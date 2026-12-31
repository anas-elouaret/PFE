import { useEffect } from "react";

/**
 * The home page's scroll story, built with GSAP ScrollTrigger.
 *
 * Each movement carries one idea: the logo is a puzzle, so the three promises
 * slide together like its pieces; the workflow is a path, so a line runs from
 * the brief to the launch.
 *
 * GSAP is fetched after the page has rendered, and every element is complete
 * and visible in the markup. If the download fails, or the visitor asked for
 * reduced motion, the page is simply still.
 */
export default function useHomeMotion(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    let cancelled = false;
    let cleanup;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")])
      .then(([{ gsap }, { ScrollTrigger }]) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        cleanup = build(root, gsap, ScrollTrigger);
      })
      .catch(() => {
        /* The page reads fine without it. */
      });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [rootRef]);
}

function build(root, gsap, ScrollTrigger) {
  const mm = gsap.matchMedia(root);

  mm.add(
    {
      motion: "(prefers-reduced-motion: no-preference)",
      desktop: "(min-width: 1024px)",
    },
    ({ conditions }) => {
      if (!conditions.motion) return undefined;
      const { desktop } = conditions;
      const section = (name) => root.querySelector(`[data-motion="${name}"]`);
      const parts = (el, name) => gsap.utils.toArray(`[data-${name}]`, el);
      // Hiding something the visitor is already reading would look like a
      // glitch, so an entrance is only set up for sections still below.
      const isBelow = (el) => el && el.getBoundingClientRect().top > window.innerHeight * 0.9;

      // 1. Hero: the headline rises as the opening puzzle splits apart, only
      // when that intro is covering it.
      const hero = section("hero");
      const intro = root.querySelector(".gs-intro");
      let introWatch;
      if (hero && intro) {
        const rise = gsap.from(parts(hero, "word"), {
          y: 60,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.09,
          delay: 1.5,
        });
        // A tap or a scroll skips the intro: do not leave the headline waiting.
        introWatch = new MutationObserver(() => {
          if (intro.isConnected) return;
          introWatch.disconnect();
          if (rise.progress() === 0) rise.restart();
        });
        introWatch.observe(root, { childList: true });
      }
      // The mosaic columns drift apart at different speeds.
      if (hero && desktop) {
        parts(hero, "column").forEach((column, i) => {
          gsap.to(column, {
            y: [-40, -110, -180][i],
            ease: "none",
            scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.6 },
          });
        });
      }

      // 2. Comparison: the GROWSTACK ticks land one after the other.
      const comparison = section("comparison");
      if (isBelow(comparison)) {
        const ticks = parts(comparison, "tick").filter((el) => el.getClientRects().length);
        ticks.forEach((tick, i) => {
          gsap.from(tick, {
            scale: 0,
            rotation: -45,
            duration: 0.5,
            ease: "back.out(2.2)",
            delay: desktop ? i * 0.09 : 0,
            scrollTrigger: {
              trigger: desktop ? ticks[0] : tick,
              start: desktop ? "top 75%" : "top 88%",
              once: true,
            },
          });
        });
      }

      // 3. Promises: the pieces slide in and lock. Stacked cards on a phone
      // rise instead, so nothing pushes the page sideways.
      const why = section("why");
      if (isBelow(why)) {
        const towardsStart = document.documentElement.dir === "rtl" ? 1 : -1;
        const from = [
          { x: 160 * towardsStart, rotation: 7 * towardsStart },
          { y: 120 },
          { x: -160 * towardsStart, rotation: -7 * towardsStart },
        ];
        const cards = parts(why, "card");
        if (desktop) {
          const tl = gsap.timeline({
            scrollTrigger: { trigger: cards[0], start: "top 95%", end: "top 45%", scrub: 0.5 },
          });
          cards.forEach((card, i) => tl.from(card, { ...from[i], autoAlpha: 0, ease: "power2.out" }, 0));
        } else {
          cards.forEach((card) =>
            gsap.from(card, {
              y: 50,
              autoAlpha: 0,
              duration: 0.6,
              ease: "power2.out",
              scrollTrigger: { trigger: card, start: "top 90%", once: true },
            })
          );
        }
      }

      // 4. Workflow: held in place on a large screen while the line travels
      // from step to step. On a phone each step lights up as it is reached.
      const workflow = section("workflow");
      if (isBelow(workflow)) {
        const cards = parts(workflow, "card");
        const badges = parts(workflow, "badge");
        const lit = { backgroundColor: "#f97316", color: "#ffffff", duration: 0.2 };
        const pin = desktop && workflow.offsetHeight < window.innerHeight - 64;

        if (pin) {
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: workflow,
              start: "center center+=32",
              end: "+=1100",
              pin: true,
              scrub: 0.5,
              anticipatePin: 1,
            },
          });
          tl.fromTo(parts(workflow, "line"), { scaleX: 0 }, { scaleX: 1, duration: 3 }, 0);
          cards.forEach((card, i) => {
            if (i > 0) tl.from(card, { autoAlpha: 0.25, y: 24, duration: 0.4 }, i - 0.4);
            tl.to(badges[i], lit, i === 0 ? 0 : i - 0.1);
          });
          tl.to({}, { duration: 0.4 });
        } else {
          cards.forEach((card, i) => {
            gsap
              .timeline({ scrollTrigger: { trigger: card, start: "top 82%", once: true } })
              .from(card, { y: 40, autoAlpha: 0, duration: 0.5, ease: "power2.out" })
              .to(badges[i], lit, "-=0.15");
          });
        }
      }

      // 5. Deliverables: one stack of files, dealt out into four.
      const deliverables = section("deliverables");
      if (isBelow(deliverables)) {
        const cards = parts(deliverables, "card");
        if (desktop) {
          const grid = cards[0].parentElement;
          gsap.from(cards, {
            x: (i, card) => grid.offsetWidth / 2 - (card.offsetLeft - grid.offsetLeft + card.offsetWidth / 2),
            rotation: (i) => (i - 1.5) * 5,
            autoAlpha: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.06,
            scrollTrigger: { trigger: grid, start: "top 78%", once: true },
          });
        } else {
          cards.forEach((card) =>
            gsap.from(card, {
              scale: 0.92,
              autoAlpha: 0,
              duration: 0.5,
              ease: "power2.out",
              scrollTrigger: { trigger: card, start: "top 90%", once: true },
            })
          );
        }
      }

      // 6. Closing: the two halves of the logo fly in and lock, then the
      // question lights up word by word.
      const cta = section("cta");
      if (isBelow(cta)) {
        const [left, right] = parts(cta, "half");
        const reach = desktop ? 620 : 210;
        gsap
          .timeline({ scrollTrigger: { trigger: cta, start: "top 85%", end: desktop ? "top 15%" : "top 25%", scrub: 0.5 } })
          .from(left, { x: -reach, rotation: -50, duration: 1, ease: "power2.in" }, 0)
          .from(right, { x: reach, rotation: 50, duration: 1, ease: "power2.in" }, 0)
          .from(parts(cta, "glow"), { scale: 0, autoAlpha: 0, duration: 0.35, ease: "power2.out" }, 0.98)
          .from(parts(cta, "word"), { opacity: 0.12, y: 26, duration: 0.3, stagger: 0.1 }, 1);
      }

      return () => introWatch?.disconnect();
    }
  );

  // Opening a question in the FAQ, or a late web font, moves everything below.
  let height = root.offsetHeight;
  let timer;
  const observer = new ResizeObserver(() => {
    if (Math.abs(root.offsetHeight - height) < 2) return;
    height = root.offsetHeight;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
  });
  observer.observe(root);

  return () => {
    window.clearTimeout(timer);
    observer.disconnect();
    mm.revert();
  };
}
