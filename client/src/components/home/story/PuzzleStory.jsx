import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight } from "lucide-react";
import { getServiceImage } from "../../../data/serviceAssets";
import "./story.css";

// The order the pieces come forward in; SLOTS in puzzleScene.js says where
// each one locks.
const FAMILIES = [
  { key: "marketing", to: "/services/marketing-strategy", image: "market-research" },
  { key: "social", to: "/services/social-media", image: "social-media-design" },
  { key: "ugc", to: "/services/ugc", image: "tiktok-videos" },
  { key: "graphic", to: "/services/graphic-design", image: "logo-design" },
  { key: "photo", to: "/services/photography", image: "product-photography" },
  { key: "web", to: "/services/web-development", image: "landing-page" },
  { key: "automation", to: "/services/automation", image: "agent-whatsapp" },
];

/**
 * The home page's opening: a puzzle in 3D, assembled by scrolling.
 *
 * Seven service families lock into place one by one, one piece stays missing,
 * and it is the visitor's own brand. When it lands, the board becomes the
 * GROWSTACK logo.
 *
 * The words are ordinary HTML over the canvas, there before the 3D arrives.
 * `onUnavailable` hands the page back to the still hero if the 3D cannot run.
 */
export default function PuzzleStory({ onUnavailable }) {
  const { t, i18n } = useTranslation();
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const [ready, setReady] = useState(false);
  const label = t("story_label");
  const rtl = i18n.dir() === "rtl";

  useEffect(() => {
    const stage = stageRef.current;
    let cancelled = false;
    let cleanup;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger"), import("./puzzleScene"), import("./puzzleTimeline")])
      .then(([{ gsap }, { ScrollTrigger }, { createPuzzleScene }, { buildTimeline }]) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        const rich = window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches;
        const scene = createPuzzleScene(canvasRef.current, {
          photos: FAMILIES.map((f) => getServiceImage(f.image)),
          label,
          rich,
          onReady: () => !cancelled && setReady(true),
        });
        const ctx = gsap.context(() => buildTimeline({ gsap, ScrollTrigger, scene, stage, rtl }), stage);
        const resize = new ResizeObserver(scene.resize);
        resize.observe(stage);
        const watch = new IntersectionObserver(([entry]) => scene.setRunning(entry.isIntersecting));
        watch.observe(stage);
        cleanup = () => {
          watch.disconnect();
          resize.disconnect();
          ctx.revert();
          scene.dispose();
        };
      })
      .catch(() => !cancelled && onUnavailable?.());

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [label, rtl, onUnavailable]);

  const skip = () => document.getElementById("after-story")?.scrollIntoView();

  return (
    <section ref={stageRef} className="gs-story" data-ready={ready || undefined}>
      {/* A canvas cannot be handed to a second renderer, so it is replaced
          when the scene is rebuilt for another language. */}
      <canvas key={i18n.language} ref={canvasRef} className="gs-story-canvas" aria-hidden="true" />
      <div className="gs-story-shade" aria-hidden="true" />

      <div className="gs-story-open" data-open>
        <p className="gs-story-kicker">{t("hero_badge")}</p>
        <h1>{t("hero_h1")}</h1>
        <p className="gs-story-lead">{t("hero_desc_sub")}</p>
        <Link to="/services" className="gs-story-button">{t("hero_cta2")}</Link>
      </div>
      <p className="gs-story-hint" data-hint aria-hidden="true">
        {t("story_scroll")}
        <ArrowDown size={16} />
      </p>

      <ol className="gs-story-families">
        {FAMILIES.map((family, i) => (
          <li key={family.key} data-family>
            <span className="gs-story-number" aria-hidden="true">{`0${i + 1}`}</span>
            <h2>{t(`story_${family.key}`)}</h2>
            <Link to={family.to}>
              {t("story_see")}
              <ArrowRight size={16} className="rtl:rotate-180" />
            </Link>
          </li>
        ))}
      </ol>

      <div className="gs-story-missing">
        <p data-missing>{t("story_missing")}</p>
        <p data-yours>{t("story_yours")}</p>
      </div>

      <div className="gs-story-end" data-end>
        <p dir="ltr">{t("hero_heading2")}</p>
        <Link to="/get-started" className="gs-story-button">
          {t("cta_cta1")}
          <ArrowRight size={16} className="rtl:rotate-180" />
        </Link>
      </div>

      <div className="gs-story-flash" data-flash aria-hidden="true" />
      <button type="button" className="gs-story-skip" data-skip onClick={skip}>{t("story_skip")}</button>
    </section>
  );
}
