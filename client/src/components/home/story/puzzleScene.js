import {
  AdditiveBlending, BufferAttribute, BufferGeometry, CanvasTexture, Color, DirectionalLight,
  ExtrudeGeometry, Fog, GridHelper, Group, MathUtils, Mesh, MeshBasicMaterial, MeshPhysicalMaterial,
  MeshStandardMaterial, PMREMGenerator, PerspectiveCamera, PlaneGeometry, PointLight, Points, PointsMaterial,
  RingGeometry, SRGBColorSpace, Scene, Shape, TextureLoader, Vector2, WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";

/**
 * The opening scene: seven services and the visitor's own brand, as the eight
 * pieces of one puzzle that locks into the GROWSTACK logo.
 *
 * This file only knows how to draw a given moment. `state` holds that moment
 * and is moved by the scroll timeline in PuzzleStory.jsx.
 */

const COLS = 4;
const ROWS = 2;
const NAVY = "#17305f";
const ORANGE = "#e8501f";
const NIGHT = "#070b14";

// Where each piece locks. The visitor's piece is the last one placed.
export const SLOTS = [[0, 0], [2, 1], [1, 1], [3, 0], [0, 1], [3, 1], [1, 0], [2, 0]];
export const slotPosition = ([c, r]) => ({ x: c - (COLS - 1) / 2, y: (ROWS - 1) / 2 - r });

// Knob directions of the shared edges: 1 points right or down.
const KNOB_RIGHT = [[1, -1, 1], [-1, 1, 1]];
const KNOB_DOWN = [1, -1, 1, -1];

function edge(shape, x0, y0, x1, y1, side) {
  const dx = x1 - x0;
  const dy = y1 - y0;
  // `side` pushes the knob to the outside (1) or the inside (-1) of the piece.
  const at = (t, d) => [x0 + dx * t + dy * d * side, y0 + dy * t - dx * d * side];
  shape.lineTo(...at(0.38, 0));
  shape.bezierCurveTo(...at(0.43, 0), ...at(0.43, 0.045), ...at(0.405, 0.085));
  shape.bezierCurveTo(...at(0.33, 0.24), ...at(0.67, 0.24), ...at(0.595, 0.085));
  shape.bezierCurveTo(...at(0.57, 0.045), ...at(0.57, 0), ...at(0.62, 0));
  shape.lineTo(x1, y1);
}

function pieceGeometry([c, r]) {
  const h = 0.5;
  const s = new Shape();
  s.moveTo(-h, -h);
  // Counter-clockwise: bottom, right, top, left. The outer sides all carry a
  // knob, like the logo itself.
  edge(s, -h, -h, h, -h, r === ROWS - 1 ? 1 : KNOB_DOWN[c]);
  edge(s, h, -h, h, h, c === COLS - 1 ? 1 : KNOB_RIGHT[r][c]);
  edge(s, h, h, -h, h, r === 0 ? 1 : -KNOB_DOWN[c]);
  edge(s, -h, h, -h, -h, c === 0 ? 1 : -KNOB_RIGHT[r][c - 1]);
  const g = new ExtrudeGeometry(s, {
    depth: 0.16, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.022, bevelOffset: -0.024,
    bevelSegments: 4, curveSegments: 14,
  });
  g.translate(0, 0, -0.08);
  return g;
}

function labelTexture(text) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  const ctx = canvas.getContext("2d");
  const fill = ctx.createLinearGradient(0, 0, 1024, 1024);
  fill.addColorStop(0, "#ffb27a");
  fill.addColorStop(0.5, "#ff6a1f");
  fill.addColorStop(1, "#d93f0c");
  ctx.fillStyle = fill;
  ctx.fillRect(0, 0, 1024, 1024);
  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const words = text.split(" ");
  let size = 170;
  do {
    size -= 4;
    ctx.font = `900 ${size}px Inter, "Noto Sans Arabic", system-ui, sans-serif`;
  } while (Math.max(...words.map((w) => ctx.measureText(w).width)) > 590);
  words.forEach((w, i) => ctx.fillText(w, 512, 512 + (i - (words.length - 1) / 2) * size * 1.05));
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

function glowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext("2d");
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.25, "rgba(255,170,100,.55)");
  g.addColorStop(1, "rgba(249,115,22,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return new CanvasTexture(canvas);
}

function faceMaterial(map, logo, slot, shared, tint) {
  const material = new MeshPhysicalMaterial({
    map, roughness: 0.5, metalness: 0, clearcoat: 0.3, clearcoatRoughness: 0.3, envMapIntensity: 0.4,
  });
  const own = { uSlot: { value: new Vector2(slot[0], ROWS - 1 - slot[1]) }, uLogo: { value: logo }, uTint: { value: tint } };
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, own, shared);
    // Extruded faces carry the shape's own x,y as their uv.
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec2 vFace;")
      .replace("#include <uv_vertex>", "#include <uv_vertex>\nvFace = uv;");
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec2 vFace;
        uniform vec2 uSlot; uniform sampler2D uLogo; uniform float uReveal; uniform float uPower; uniform vec3 uTint;
        float gsLit = 0.0; float gsFront = 0.0; vec3 gsLogo = vec3(0.0);`
      )
      .replace(
        "#include <map_fragment>",
        `vec3 photo = texture2D(map, vFace / 1.44 + 0.5).rgb;
        photo = mix(photo, photo * uTint * 2.2, 0.22);
        vec2 board = (uSlot + vFace + 0.5) / vec2(${COLS}.0, ${ROWS}.0);
        gsLogo = texture2D(uLogo, clamp(board, 0.002, 0.998)).rgb;
        // The logo spreads as a wave from the piece that completed it.
        float d = distance(board * vec2(2.0, 1.0), vec2(1.25, 0.75));
        gsLit = smoothstep(d - 0.12, d + 0.02, uReveal * 1.7 - 0.12);
        gsFront = gsLit * (1.0 - smoothstep(d + 0.02, d + 0.3, uReveal * 1.7 - 0.12)) * step(0.001, uReveal) * step(uReveal, 0.999);
        diffuseColor.rgb *= mix(photo, gsLogo, gsLit);`
      )
      .replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>
        float bright = smoothstep(0.35, 0.9, max(gsLogo.r * 0.75 + gsLogo.g * 0.6, gsLogo.b));
        totalEmissiveRadiance += gsLogo * gsLit * bright * uPower + vec3(1.0, 0.55, 0.2) * gsFront * 1.6;`
      );
  };
  return material;
}

export function createPuzzleScene(canvas, { photos, label, rich, onReady }) {
  const renderer = new WebGLRenderer({ canvas, antialias: !rich, powerPreference: "high-performance" });
  const scene = new Scene();
  scene.background = new Color(NIGHT);
  scene.fog = new Fog(NIGHT, 9, 24);
  const camera = new PerspectiveCamera(40, 1, 0.1, 60);

  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.04).texture;
  scene.environment = environment;
  scene.environmentIntensity = 0.5;

  const key = new DirectionalLight("#ffffff", 1.75);
  key.position.set(2, 4, 7);
  const warm = new PointLight("#ff7a2a", 13, 14);
  const cold = new PointLight("#4f8dff", 13, 14);
  scene.add(key, warm, cold);

  // ── Pieces ────────────────────────────────────────────────
  const loader = new TextureLoader();
  loader.setCrossOrigin("anonymous");
  const anisotropy = renderer.capabilities.getMaxAnisotropy();
  const load = (url) => {
    const texture = loader.load(url);
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = anisotropy;
    return texture;
  };
  const logo = load("/story/logo-face.webp");
  const shared = { uReveal: { value: 0 }, uPower: { value: 0 } };
  const board = new Group();
  scene.add(board);
  const disposables = [logo, environment, pmrem];

  const pieces = SLOTS.map((slot, i) => {
    const map = i < 7 ? load(photos[i]) : labelTexture(label);
    const orange = slot[0] >= 2;
    const geometry = pieceGeometry(slot);
    const face = faceMaterial(map, logo, slot, shared, new Color(orange ? ORANGE : NAVY));
    const side = new MeshStandardMaterial({
      color: orange ? ORANGE : NAVY, roughness: 0.32, metalness: 0.35,
      emissive: orange ? ORANGE : "#1d4ea8", emissiveIntensity: i === 7 ? 0.7 : 0.22,
    });
    const mesh = new Mesh(geometry, [face, side]);
    board.add(mesh);
    disposables.push(map, geometry, face, side);
    return mesh;
  });

  // ── Light effects ─────────────────────────────────────────
  const glowMap = glowTexture();
  const glowMaterial = new MeshBasicMaterial({ map: glowMap, transparent: true, blending: AdditiveBlending, depthWrite: false, fog: false });
  const glow = new Mesh(new PlaneGeometry(1, 1), glowMaterial);
  const ringMaterial = new MeshBasicMaterial({ color: "#ffa060", transparent: true, blending: AdditiveBlending, depthWrite: false, fog: false });
  const ring = new Mesh(new RingGeometry(0.94, 1, 96), ringMaterial);
  board.add(glow, ring);

  const count = rich ? 900 : 380;
  const dust = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    dust[i * 3] = MathUtils.randFloatSpread(26);
    dust[i * 3 + 1] = MathUtils.randFloatSpread(14);
    dust[i * 3 + 2] = MathUtils.randFloat(-14, 9);
  }
  const dustGeometry = new BufferGeometry().setAttribute("position", new BufferAttribute(dust, 3));
  const dustMaterial = new PointsMaterial({ map: glowMap, size: 0.09, color: "#ffb48a", transparent: true, opacity: 0.75, blending: AdditiveBlending, depthWrite: false });
  const points = new Points(dustGeometry, dustMaterial);
  const floor = new GridHelper(60, 60, "#f97316", "#f97316");
  floor.position.y = -2.7;
  floor.material.transparent = true;
  floor.material.opacity = 0.34;
  scene.add(points, floor);
  disposables.push(glowMap, glowMaterial, glow.geometry, ring.geometry, ringMaterial, dustGeometry, dustMaterial, floor.geometry, floor.material);

  // ── Output ────────────────────────────────────────────────
  let composer;
  let bloom;
  if (rich) {
    composer = new EffectComposer(renderer);
    composer.renderTarget1.samples = 4;
    composer.renderTarget2.samples = 4;
    composer.addPass(new RenderPass(scene, camera));
    bloom = new UnrealBloomPass(new Vector2(1, 1), 0.28, 0.5, 1.05);
    composer.addPass(bloom);
    composer.addPass(new OutputPass());
  }

  /** The moment being drawn. Every number here is tweened by the scroll. */
  const state = {
    camera: { x: 0, y: 0, z: 8.2, shake: 0 },
    pieces: pieces.map(() => ({ x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s: 1, float: 1 })),
    glow: { x: 0, y: 0, size: 0, ring: 0, ringOpacity: 0 },
    reveal: 0,
    power: 0,
    tilt: 0,
  };

  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  let portrait = false;
  let running = false;
  let ready = false;
  let start;

  function draw(now) {
    start ??= now;
    const t = (now - start) / 1000;
    mouse.x += (mouse.tx - mouse.x) * 0.06;
    mouse.y += (mouse.ty - mouse.y) * 0.06;

    pieces.forEach((mesh, i) => {
      const p = state.pieces[i];
      const f = p.float;
      mesh.position.set(p.x + Math.sin(t * 0.5 + i * 1.7) * 0.1 * f, p.y + Math.sin(t * 0.8 + i * 2.1) * 0.16 * f, p.z);
      mesh.rotation.set(
        p.rx + Math.sin(t * 0.45 + i) * 0.22 * f + mouse.y * 0.12 * f,
        p.ry + Math.cos(t * 0.38 + i * 1.3) * 0.28 * f + mouse.x * 0.2 * f,
        p.rz + Math.sin(t * 0.3 + i * 0.7) * 0.1 * f
      );
      mesh.scale.setScalar(p.s);
    });

    shared.uReveal.value = state.reveal;
    shared.uPower.value = state.power * (1 + Math.sin(t * 2.2) * 0.08);
    glow.position.set(state.glow.x, state.glow.y, 0.3);
    glow.scale.setScalar(Math.max(0.001, state.glow.size));
    glow.visible = state.glow.size > 0.01;
    ring.position.set(state.glow.x, state.glow.y, 0.16);
    ring.scale.setScalar(Math.max(0.001, state.glow.ring));
    ringMaterial.opacity = state.glow.ringOpacity;
    ring.visible = state.glow.ringOpacity > 0.01;
    board.rotation.y = state.tilt * Math.sin(t * 0.5) * 0.18 + mouse.x * 0.14 * state.tilt;
    board.rotation.x = -mouse.y * 0.1 * state.tilt;
    floor.position.z = (t * 0.6) % 1;
    points.rotation.y = t * 0.012;
    points.position.z = (8.2 - state.camera.z) * 0.3;

    const c = state.camera;
    // A tall screen sees far less width: step back so the board still fits.
    const back = portrait ? 1.62 : 1;
    const shake = c.shake * 0.09;
    camera.position.set(
      c.x * (portrait ? 0 : 1) + mouse.x * 0.35 + Math.sin(t * 71) * shake,
      c.y - mouse.y * 0.22 + Math.cos(t * 63) * shake,
      c.z * back
    );
    camera.lookAt(c.x * (portrait ? 0 : 1), c.y * 0.9, 0);
    warm.position.set(3.2 + mouse.x * 2, 1.6 - mouse.y, 3.2);
    cold.position.set(-3.4 + mouse.x * 2, -0.6 - mouse.y, 3.2);

    if (composer) composer.render();
    else renderer.render(scene, camera);
    if (!ready) {
      ready = true;
      onReady?.();
    }
  }

  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas.parentElement;
    if (!w || !h) return;
    const ratio = Math.min(window.devicePixelRatio || 1, rich ? 1.6 : 1.75);
    portrait = w / h < 0.95;
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h, false);
    composer?.setPixelRatio(ratio);
    composer?.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  const onPointer = (e) => {
    mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
  };
  if (window.matchMedia("(pointer: fine)").matches) window.addEventListener("pointermove", onPointer, { passive: true });
  resize();

  return {
    state,
    resize,
    /** Draws only while the stage is on screen. */
    setRunning(next) {
      if (next === running) return;
      running = next;
      renderer.setAnimationLoop(next ? draw : null);
    },
    dispose() {
      renderer.setAnimationLoop(null);
      window.removeEventListener("pointermove", onPointer);
      disposables.forEach((d) => d.dispose());
      room.dispose();
      bloom?.dispose();
      composer?.dispose();
      renderer.dispose();
    },
  };
}
