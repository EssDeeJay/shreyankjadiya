import * as THREE from "three";
import { D, W, bake, materials, studio } from "./kit";
import { buildLayers, type Pulse } from "./layers";

/**
 * The six layers as one lit 3D object. The page sends a single number, how far
 * the visitor has scrolled through the layers, and the scene works out every
 * position from it. Nothing jumps from step to step, so it's as smooth as the
 * scrolling itself. It stops drawing when it's off screen.
 */
export const LAYER_COUNT = 6;
const GAP = 0.98;

export type Anchor = { x: number; y: number };

export type View = {
  /** -1 shows the whole stack, 0 to 5 open a layer. Fractions are in between. */
  progress: number;
  /** Shift from the centre, as a share of the canvas. */
  x: number;
  y: number;
  zoom: number;
};

export type StackScene = {
  view(next: View): void;
  /** Lift the layers apart, or start with them together. */
  open(value: boolean): void;
  pointer(x: number, y: number): void;
  resize(): void;
  setVisible(value: boolean): void;
  dispose(): void;
};

export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (t: number) => {
  const c = Math.min(1, Math.max(0, t));
  return c * c * c * (c * (c * 6 - 15) + 10);
};

/** Height of a layer, and the camera, when `state` is the open layer. */
const slot = (index: number) => ((LAYER_COUNT - 1) / 2 - index) * GAP;
const layerY = (index: number, state: number, lift: number) =>
  slot(index) + (state >= 0 && index < state ? lift : 0);
const cameraAt = (state: number) =>
  state < 0
    ? { look: 0.1, distance: 17.4, yaw: 0.66, pitch: 0.42 }
    : { look: slot(state) + 0.1, distance: 11.8, yaw: 0.5, pitch: 0.66 };

export async function createStackScene({
  canvas,
  store,
  font,
  still,
  touch,
  onFrame,
  onTooSlow,
}: {
  canvas: HTMLCanvasElement;
  /** Screenshot for the tablet on the commerce layer. */
  store: THREE.Texture;
  font: string;
  /** No idle movement, and changes happen at once. */
  still: boolean;
  /** Phones and tablets: lighter shadows, and no movement between scrolls. */
  touch: boolean;
  onFrame: (anchors: Anchor[], opened: number) => void;
  /** Called once if this device can't keep up. The page then shows a still. */
  onTooSlow?: () => void;
}): Promise<StackScene> {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;

  const scene = new THREE.Scene();
  scene.environment = studio(renderer);
  const camera = new THREE.PerspectiveCamera(24, 1, 1, 180);

  const key = new THREE.DirectionalLight("#fff4e6", 2.4);
  key.position.set(3.2, 11, 3.4);
  key.castShadow = true;
  const shadowSize = touch ? 1024 : 1536;
  key.shadow.mapSize.set(shadowSize, shadowSize);
  key.shadow.radius = 5;
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.02;
  Object.assign(key.shadow.camera, { left: -4, right: 4, top: 6, bottom: -6, near: 1, far: 24 });
  const cool = new THREE.DirectionalLight("#6f9bff", 1.8);
  cool.position.set(-7, 2.5, 3);
  const warm = new THREE.DirectionalLight("#ffab70", 1.5);
  warm.position.set(5, 1, -6);
  scene.add(key, cool, warm);

  const pulses: Pulse[] = [];
  const layers = buildLayers(materials(), store, font, pulses).map(bake);
  scene.add(...layers);

  const target: View = { progress: -1, x: 0, y: 0, zoom: 1 };
  const now = { ...target, open: still ? 1 : 0, yaw: 0, pitch: 0 };
  const pointer = { x: 0, y: 0 };
  let opened = still;
  let placed = false;
  let visible = true;
  let frame = 0;
  let last = 0;
  let clock = 0;
  let detail = 1;
  let before = 0;
  let capped = false;
  let rest = 0;
  const gaps: number[] = [];
  let shadowKey = NaN;
  let idle = false;

  /**
   * If scrolling isn't smooth, draw fewer pixels while things move, and go back
   * to full sharpness when they stop. Some browsers hold every page to 30
   * frames a second to save power. Fewer pixels can't help there, so if the
   * change makes no difference it's undone for good.
   */
  function watchSpeed(gap: number) {
    if (!last || idle || capped || gap > 250) return;
    gaps.push(gap);
    if (gaps.length < 24) return;
    const usual = gaps.sort((a, b) => a - b)[12];
    gaps.length = 0;
    if (detail === 1) {
      if (usual > 21) {
        before = usual;
        detail = 0.6;
      }
      return;
    }
    if (usual > 90) {
      visible = false;
      onTooSlow?.();
    } else if (usual > before * 0.85) {
      detail = 1;
      capped = true;
    }
  }

  function sharpness(level: number) {
    const full = Math.min(window.devicePixelRatio, touch ? 2 : 1.5);
    const ratio = Math.max(Math.min(full, 1) * 0.8, full * level);
    if (ratio === renderer.getPixelRatio()) return;
    renderer.setPixelRatio(ratio);
  }

  const point = new THREE.Vector3();
  function render(time: number) {
    frame = 0;
    // When nothing is scrolling, half the frames are enough.
    if (idle && time - last < 28) return request();
    watchSpeed(time - last);
    if (!visible) return;
    const sharp = detail === 1 || rest > 5;
    sharpness(sharp ? 1 : detail);
    const delta = Math.min(0.05, last ? (time - last) / 1000 : 0.016);
    last = time;
    clock += delta;

    let moving = false;
    const follow = (from: number, to: number, speed: number) => {
      if (Math.abs(to - from) < 0.0004) return to;
      moving = true;
      return still ? to : mix(from, to, 1 - Math.exp(-delta * speed));
    };
    now.open = follow(now.open, opened ? 1 : 0, 3.4);
    now.progress = follow(now.progress, target.progress, 11);
    now.x = follow(now.x, target.x, 11);
    now.y = follow(now.y, target.y, 16);
    now.zoom = follow(now.zoom, target.zoom, 11);
    now.yaw = follow(now.yaw, pointer.x * 0.16, 3);
    now.pitch = follow(now.pitch, pointer.y * 0.08, 3);

    // Between two layers, ease out of one and into the next.
    const from = Math.min(LAYER_COUNT - 1, Math.floor(now.progress));
    const to = Math.min(LAYER_COUNT - 1, from + 1);
    const blend = smooth((now.progress - from - 0.12) / 0.76);

    // Far enough to clear the top of the screen, however small the object is.
    const lift = 0.8 + 2.5 / now.zoom;
    layers.forEach((layer, index) => {
      const apart = mix(layerY(index, from, lift), layerY(index, to, lift), blend);
      layer.position.y = mix(slot(index) * 0.43, apart, now.open);
    });
    const shadow = now.open * 10 + from + blend;
    if (shadow !== shadowKey) {
      shadowKey = shadow;
      renderer.shadowMap.needsUpdate = true;
    }

    // Data moving through the workflow.
    const flowing = !still && now.progress < 2;
    if (flowing)
      for (const { object, curve, offset } of pulses) {
        const t = (clock * 0.42 + 1 - offset) % 1;
        const local = Math.min(1, t / 0.55);
        curve.getPoint(local, object.position);
        object.scale.setScalar(t < 0.55 ? 1 : 0.001);
      }

    const a = cameraAt(from);
    const b = cameraAt(to);
    const sway = still || touch ? 0 : Math.sin(clock * 0.35) * 0.05;
    const yaw = mix(a.yaw, b.yaw, blend) + now.yaw + sway;
    const pitch = mix(a.pitch, b.pitch, blend) + now.pitch;
    const look = mix(a.look, b.look, blend);
    const distance = mix(a.distance, b.distance, blend) / now.zoom;
    camera.position.set(
      Math.sin(yaw) * Math.cos(pitch) * distance,
      look + Math.sin(pitch) * distance,
      Math.cos(yaw) * Math.cos(pitch) * distance,
    );
    camera.lookAt(0, look, 0);
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    camera.setViewOffset(width, height, -now.x * width, -now.y * height, width, height);
    renderer.render(scene, camera);

    onFrame(
      layers.map((layer) => {
        point.set(W / 2, layer.position.y + 0.06, -D / 2).project(camera);
        return { x: (point.x * 0.5 + 0.5) * width, y: (-point.y * 0.5 + 0.5) * height };
      }),
      now.open,
    );

    // Phones only keep drawing for the workflow layer, to save battery.
    const showing = touch ? flowing && now.progress > 0.4 : !still;
    idle = !moving;
    rest = moving ? 0 : rest + 1;
    if (moving || showing || !sharp) request();
    else last = 0;
  }

  function request() {
    if (!frame && visible) frame = requestAnimationFrame(render);
  }

  function resize() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    sharpness(1);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    request();
  }

  camera.position.set(8, 6, 12);
  camera.lookAt(0, 0, 0);
  // Prepare shaders and textures before the first frame, not during it.
  scene.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return;
    const { map } = object.material as THREE.MeshPhysicalMaterial;
    if (map) renderer.initTexture(map);
  });
  await renderer.compileAsync(scene, camera);
  resize();

  return {
    view(next) {
      Object.assign(target, next);
      if (!placed) {
        placed = true;
        Object.assign(now, next);
      }
      request();
    },
    open(value) {
      opened = value;
      request();
    },
    pointer(x, y) {
      pointer.x = x;
      pointer.y = y;
      request();
    },
    resize,
    setVisible(value) {
      visible = value;
      last = 0;
      request();
    },
    dispose() {
      visible = false;
      cancelAnimationFrame(frame);
      scene.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;
        object.geometry.dispose();
        const material = object.material as THREE.MeshPhysicalMaterial;
        material.map?.dispose();
        material.dispose();
      });
      scene.environment?.dispose();
      renderer.dispose();
    },
  };
}
