import * as THREE from "three";
import { D, W, materials, studio } from "./kit";
import { buildLayers, type Pulse } from "./layers";

/**
 * Draws each layer once, on a transparent background, from one fixed angle.
 * The site only ever shows these pictures, so visitors never run any 3D.
 */
const YAW = 0.58;
const PITCH = 0.56;
/** What one picture covers, in scene units. */
const FRAME = { width: 5.2, height: 3.4, lift: 0.16 };

async function render(width: number) {
  await document.fonts.load("600 40px Mona");
  const store = await new THREE.TextureLoader().loadAsync("store.webp");
  store.colorSpace = THREE.SRGBColorSpace;
  store.anisotropy = 16;

  const height = Math.round((width * FRAME.height) / FRAME.width);
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.setSize(width, height);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  scene.environment = studio(renderer);
  const key = new THREE.DirectionalLight("#fff4e6", 2.4);
  key.position.set(3.2, 11, 3.4);
  key.castShadow = true;
  key.shadow.mapSize.set(4096, 4096);
  key.shadow.radius = 5;
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.02;
  Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 24 });
  const cool = new THREE.DirectionalLight("#6f9bff", 1.8);
  cool.position.set(-7, 2.5, 3);
  const warm = new THREE.DirectionalLight("#ffab70", 1.5);
  warm.position.set(5, 1, -6);
  scene.add(key, cool, warm);

  // A long lens, so the same picture looks right at any height in the stack.
  const fov = 9;
  const camera = new THREE.PerspectiveCamera(fov, FRAME.width / FRAME.height, 1, 120);
  const distance = FRAME.height / 2 / Math.tan((fov * Math.PI) / 360);
  camera.position.set(
    Math.sin(YAW) * Math.cos(PITCH) * distance,
    FRAME.lift + Math.sin(PITCH) * distance,
    Math.cos(YAW) * Math.cos(PITCH) * distance,
  );
  camera.lookAt(0, FRAME.lift, 0);

  const pulses: Pulse[] = [];
  const layers = buildLayers(materials(), store, "Mona", pulses);
  pulses.forEach(({ object, curve }, i) => curve.getPoint([0.55, 0.3, 0.7, 0.45, 0.4, 0.75][i], object.position));

  const pictures = layers.map((layer) => {
    scene.add(layer);
    renderer.render(scene, camera);
    scene.remove(layer);
    return renderer.domElement.toDataURL("image/png");
  });
  const corner = new THREE.Vector3(W / 2, 0.06, -D / 2).project(camera);
  return {
    pictures,
    /** Where a label points: the back right corner, as a share of the picture. */
    corner: [corner.x / 2 + 0.5, 0.5 - corner.y / 2],
  };
}

(window as unknown as { render: typeof render }).render = render;
