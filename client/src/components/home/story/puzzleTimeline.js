import { SLOTS, slotPosition } from "./puzzleScene";

// Where the pieces drift before the story starts: a loose ring that leaves
// the middle free for the headline. [x, y, z, rx, ry, rz]
const DRIFT = [
  [-3.5, 1.45, 0.6, 0.4, 0.7, -0.4], [3.4, -1.45, 1.2, -0.5, -0.6, 0.5], [-2.9, -1.6, 1.8, -0.3, 0.8, 0.6],
  [3.1, 1.55, 0.2, 0.5, -0.8, -0.3], [-4.5, -0.1, -1, 0.2, 0.9, 0.2], [4.5, 0.15, -0.6, -0.2, -0.9, -0.5],
  [1.1, 3.1, -3, 0.5, 0.2, 0.3],
];
const DRIFT_TALL = [
  [-1.15, 3, 0, 0.4, 0.5, -0.4], [1.2, -2.9, 0.4, -0.5, -0.5, 0.5], [-1.2, -3.1, 0.2, -0.3, 0.6, 0.6],
  [1.15, 3.1, 0.2, 0.5, -0.6, -0.3], [0, 4.1, -1.5, 0.2, 0.7, 0.2], [0.1, -4.1, -1.2, -0.2, -0.7, -0.5],
  [0, 2.5, -2.5, 0.8, 0.2, 0.3],
];

/** Everything the scroll does to the scene, in one scrubbed timeline. */
export function buildTimeline({ gsap, scene, stage, rtl }) {
  const { state } = scene;
  const q = gsap.utils.selector(stage);
  const tall = stage.clientWidth / stage.clientHeight < 0.95;
  const side = rtl ? -1 : 1;
  const families = q("[data-family]");
  const yours = state.pieces[7];
  const drift = tall ? DRIFT_TALL : DRIFT;

  // Once the story starts, whoever has not been called yet waits at the back,
  // on the side away from the words.
  const waiting = (i) =>
    tall ? { x: ((i % 3) - 1) * 1.5, y: 3.3 + (i % 2) * 1.1, z: -3 } : { x: (1.4 + (i % 3) * 1.9) * side, y: i % 2 ? 2.7 : -2.5, z: -3 };

  drift.forEach(([x, y, z, rx, ry, rz], i) => Object.assign(state.pieces[i], { x: x * side, y, z, rx, ry, rz }));
  Object.assign(yours, { x: 0, y: 40, z: 0, rx: 0.8, ry: -3.4, rz: 1.2, float: 0 });
  gsap.set(families, { autoAlpha: 0 });
  gsap.set(q("[data-missing],[data-yours],[data-end],[data-flash]"), { autoAlpha: 0 });

  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: stage,
      start: "top 64px",
      end: () => `+=${window.innerHeight * (tall ? 5.8 : 6.6)}`,
      pin: true,
      scrub: 0.8,
      // This pin pushes the whole page down, so it is measured first.
      refreshPriority: 10,
    },
  });

  const strike = (slot, at, size) => {
    const { x, y } = slotPosition(slot);
    tl.set(state.glow, { x, y }, at)
      .fromTo(state.glow, { size: 0 }, { size, duration: 0.05, immediateRender: false }, at)
      .to(state.glow, { size: 0, duration: 0.3 }, at + 0.05)
      .fromTo(state.glow, { ring: 0.3, ringOpacity: 0.9 }, { ring: size * 0.9, ringOpacity: 0, duration: 0.4, ease: "power2.out", immediateRender: false }, at);
  };

  // 0 → 1: the headline leaves and the camera moves into the cloud.
  tl.to(q("[data-hint],[data-skip]"), { autoAlpha: 0, duration: 0.25 }, 0.05)
    .to(q("[data-open]"), { autoAlpha: 0, scale: 1.25, y: -40, duration: 0.55, ease: "power1.in" }, 0.1)
    .to(state.camera, { x: tall ? 0 : -1.8 * side, y: tall ? -0.95 : 0, z: 8.6, duration: 1, ease: "power2.inOut" }, 0.1);

  state.pieces.slice(1, 7).forEach((piece, i) => tl.to(piece, { ...waiting(i + 1), duration: 0.7, ease: "power2.inOut" }, 0.1 + i * 0.03));

  // 1 → 8: each family steps forward, says its name, and locks.
  state.pieces.slice(0, 7).forEach((piece, i) => {
    const at = 0.7 + i;
    const slot = slotPosition(SLOTS[i]);
    tl.to(piece, {
      x: tall ? 0 : -0.1 * side, y: tall ? 0.7 : 0, z: tall ? 5.2 : 4.4,
      rx: -0.06, ry: -0.28 * side, rz: 0.05, float: 0.25, duration: 0.42, ease: "power2.out",
    }, at)
      .to(piece, { ry: 0.2 * side, duration: 0.3 }, at + 0.42)
      .to(piece, { x: slot.x, y: slot.y, rx: 0, ry: 0, rz: 0, float: 0, duration: 0.36, ease: "power2.inOut" }, at + 0.72)
      .to(piece, { z: 0, duration: 0.36, ease: "power3.in" }, at + 0.72)
      .fromTo(families[i], { autoAlpha: 0, x: -70 * side }, { autoAlpha: 1, x: 0, duration: 0.26, ease: "power3.out" }, at + 0.12)
      .to(families[i], { autoAlpha: 0, x: 50 * side, duration: 0.2, ease: "power2.in" }, at + 0.7);
    strike(SLOTS[i], at + 1.08, 1.7);
    tl.fromTo(state.camera, { shake: 0.35 }, { shake: 0, duration: 0.2, immediateRender: false }, at + 1.08);
  });

  // 8 → 10: the hole. Then the visitor's piece comes from behind the camera.
  const gap = slotPosition(SLOTS[7]);
  tl.to(state.camera, { x: 0, y: tall ? 0 : 0.35, z: 6.6, duration: 0.7, ease: "power2.inOut" }, 8)
    .fromTo(q("[data-missing]"), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.3, ease: "power3.out" }, 8.15)
    .fromTo(state.glow, { x: gap.x, y: gap.y, size: 0 }, { x: gap.x, y: gap.y, size: 1.5, duration: 0.4, immediateRender: false }, 8.4)
    .fromTo(yours, { x: (tall ? 3.4 : 6) * side, y: 3.4, z: tall ? 7 : 4.6 }, {
      x: tall ? 0 : gap.x * 0.6, y: tall ? 0.2 : -0.2, z: tall ? 5.4 : 3.1, rx: 0, ry: 0.25, rz: 0.06,
      duration: 0.75, ease: "power2.out", immediateRender: false,
    }, 8.85)
    .fromTo(q("[data-yours]"), { autoAlpha: 0, scale: 1.5 }, { autoAlpha: 1, scale: 1, duration: 0.25, ease: "power3.out" }, 9.3)
    .to(q("[data-missing],[data-yours]"), { autoAlpha: 0, y: -30, duration: 0.25 }, 9.95)
    .to(yours, { x: gap.x, y: gap.y, rx: 0, ry: 0, rz: 0, duration: 0.4, ease: "power2.inOut" }, 9.95)
    .to(yours, { z: 0, duration: 0.4, ease: "power4.in" }, 9.95);

  // 10 → 12: impact, and the photographs turn into the logo.
  strike(SLOTS[7], 10.35, 9);
  tl.fromTo(q("[data-flash]"), { autoAlpha: 0.85 }, { autoAlpha: 0, duration: 0.35, immediateRender: false }, 10.35)
    .fromTo(state.camera, { shake: 1.4 }, { shake: 0, duration: 0.45, immediateRender: false }, 10.35)
    .to(state, { reveal: 1, duration: 0.75, ease: "power1.inOut" }, 10.4)
    .to(state, { power: 1.15, duration: 0.6 }, 10.6)
    .to(state, { tilt: 1, duration: 0.6 }, 10.6)
    .to(state.camera, { z: 8.4, y: -0.45, duration: 0.9, ease: "power2.out" }, 10.45)
    .fromTo(q("[data-end]"), { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: "power3.out" }, 11);

  // The lit logo stays, with its button, until the page scrolls on.
  tl.to({}, { duration: 0.5 }, 11.4);

  return tl;
}
