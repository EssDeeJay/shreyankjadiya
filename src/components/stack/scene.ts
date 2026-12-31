import * as THREE from "three";
import {
  boardTexture,
  cardTexture,
  phoneTexture,
  receiptTexture,
} from "./textures";

/**
 * A store taken apart like a piece of hardware: six real layers with studio
 * lighting. The page tells it which layer to open and where the text sits.
 * It only renders while something is moving and the canvas is on screen.
 */
export const LAYER_COUNT = 6;
const W = 3.5;
const D = 2.36;

export type Anchor = { x: number; y: number };

export type StackScene = {
  /** 0 to 5 opens one layer. -1 shows the whole stack. */
  focus(index: number): void;
  assemble(value: boolean): void;
  pointer(x: number, y: number): void;
  /** Shift from the centre as a share of the canvas, and overall scale. */
  place(offsetX: number, offsetY: number, zoom: number): void;
  resize(): void;
  setVisible(value: boolean): void;
  dispose(): void;
};

function slab(w: number, d: number, h: number, r: number, bevel = 0.02) {
  const x = w / 2 - bevel;
  const y = d / 2 - bevel;
  const c = Math.max(0.001, r - bevel);
  const shape = new THREE.Shape();
  shape.moveTo(-x + c, -y);
  shape.lineTo(x - c, -y);
  shape.absarc(x - c, -y + c, c, -Math.PI / 2, 0, false);
  shape.lineTo(x, y - c);
  shape.absarc(x - c, y - c, c, 0, Math.PI / 2, false);
  shape.lineTo(-x + c, y);
  shape.absarc(-x + c, y - c, c, Math.PI / 2, Math.PI, false);
  shape.lineTo(-x, -y + c);
  shape.absarc(-x + c, -y + c, c, Math.PI, Math.PI * 1.5, false);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.001, h - bevel * 2),
    bevelEnabled: true,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 3,
    curveSegments: 10,
  });
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(0, bevel, 0);
  return geometry;
}

/** Flat rounded rectangle facing up, with the texture fitted edge to edge. */
function face(w: number, d: number, r: number) {
  const shape = new THREE.Shape();
  const x = w / 2;
  const y = d / 2;
  shape.moveTo(-x + r, -y);
  shape.lineTo(x - r, -y);
  shape.absarc(x - r, -y + r, r, -Math.PI / 2, 0, false);
  shape.lineTo(x, y - r);
  shape.absarc(x - r, y - r, r, 0, Math.PI / 2, false);
  shape.lineTo(-x + r, y);
  shape.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI, false);
  shape.lineTo(-x, -y + r);
  shape.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5, false);
  const geometry = new THREE.ShapeGeometry(shape, 10);
  const position = geometry.attributes.position;
  const uv = geometry.attributes.uv;
  for (let i = 0; i < position.count; i++)
    uv.setXY(i, position.getX(i) / w + 0.5, position.getY(i) / d + 0.5);
  geometry.rotateX(-Math.PI / 2);
  return geometry;
}

const physical = (options: THREE.MeshPhysicalMaterialParameters) =>
  new THREE.MeshPhysicalMaterial(options);

function materials() {
  return {
    graphite: physical({ color: "#4b505d", metalness: 0.95, roughness: 0.34, clearcoat: 0.4 }),
    ink: physical({ color: "#0d0f14", metalness: 0.2, roughness: 0.2, envMapIntensity: 0.55, clearcoat: 1, clearcoatRoughness: 0.08 }),
    aluminium: physical({ color: "#d5d9e2", metalness: 1, roughness: 0.27 }),
    blue: physical({ color: "#2a72ff", metalness: 0.5, roughness: 0.32, clearcoat: 0.5, envMapIntensity: 0.65 }),
    orange: physical({ color: "#ff5a1f", metalness: 0.45, roughness: 0.32, clearcoat: 0.7 }),
    yellow: physical({ color: "#ffc02e", metalness: 0.45, roughness: 0.32, clearcoat: 0.7 }),
    ceramic: physical({ color: "#e4e4e8", metalness: 0, roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.3, envMapIntensity: 0.7 }),
    gold: physical({ color: "#f0bd55", metalness: 1, roughness: 0.24 }),
    copper: physical({ color: "#e08a4f", metalness: 1, roughness: 0.2 }),
  };
}

type Materials = ReturnType<typeof materials>;

function mesh(
  geometry: THREE.BufferGeometry,
  material: THREE.Material,
  x = 0,
  y = 0,
  z = 0,
) {
  const object = new THREE.Mesh(geometry, material);
  object.position.set(x, y, z);
  object.castShadow = true;
  object.receiveShadow = true;
  return object;
}

function screen(geometry: THREE.BufferGeometry, map: THREE.Texture, y: number, level = 1) {
  const object = new THREE.Mesh(
    geometry,
    new THREE.MeshBasicMaterial({ map, toneMapped: false, color: new THREE.Color(level, level, level) }),
  );
  object.position.y = y;
  return object;
}

/** 1. The storefront: a display showing a real store. */
function storefront(m: Materials, map: THREE.Texture) {
  const g = new THREE.Group();
  g.add(mesh(slab(W, D, 0.13, 0.24), m.aluminium));
  g.add(mesh(slab(W - 0.07, D - 0.07, 0.03, 0.21, 0.01), m.ink, 0, 0.118));
  g.add(screen(face(W - 0.24, D - 0.24, 0.13), map, 0.152));
  return g;
}

/** 2. Mobile apps: two phones on an anodised plate. */
function mobile(m: Materials) {
  const g = new THREE.Group();
  g.add(mesh(slab(W, D, 0.12, 0.24), m.blue));
  const phones: Array<[number, number, number, string, string]> = [
    [-0.62, 0.02, 0.16, "#1557ff", "#35c8ff"],
    [0.62, 0.02, 0.16, "#ff5a1f", "#ffc02e"],
  ];
  for (const [x, z, turn, a, b] of phones) {
    const phone = new THREE.Group();
    phone.add(mesh(slab(0.92, 1.86, 0.1, 0.15), m.aluminium));
    phone.add(mesh(slab(0.88, 1.82, 0.02, 0.135, 0.008), m.ink, 0, 0.092));
    phone.add(screen(face(0.82, 1.76, 0.11), phoneTexture(a, b), 0.115, 0.96));
    phone.position.set(x, 0.12, z);
    phone.rotation.y = turn;
    g.add(phone);
  }
  return g;
}

/** 3. Search and product data: a sorted tray of parts. */
function parts(m: Materials) {
  const g = new THREE.Group();
  g.add(mesh(slab(W, D, 0.12, 0.24), m.graphite));
  g.add(mesh(slab(W - 0.2, D - 0.2, 0.02, 0.17, 0.008), m.ink, 0, 0.112));
  const cube = slab(0.27, 0.27, 0.2, 0.05);
  const tall = slab(0.27, 0.27, 0.34, 0.05);
  const disc = new THREE.CylinderGeometry(0.14, 0.14, 0.12, 36).translate(0, 0.06, 0);
  const ring = new THREE.TorusGeometry(0.11, 0.045, 16, 36).rotateX(Math.PI / 2).translate(0, 0.045, 0);
  const pin = new THREE.CylinderGeometry(0.07, 0.07, 0.3, 28).translate(0, 0.15, 0);
  const nut = new THREE.CylinderGeometry(0.15, 0.15, 0.13, 6).translate(0, 0.065, 0);
  const shapes = [cube, disc, ring, tall, nut, pin];
  const finishes = [m.aluminium, m.orange, m.gold, m.blue, m.aluminium, m.copper, m.yellow, m.aluminium];
  const order = [0, 2, 4, 1, 5, 3, 0, 1, 3, 0, 2, 4, 1, 0, 4, 5, 1, 0, 3, 2, 0, 2, 0, 4, 5, 2, 1, 0, 1, 3, 0, 2, 4, 0, 5];
  order.forEach((shape, i) => {
    const column = i % 7;
    const row = Math.floor(i / 7);
    g.add(
      mesh(
        shapes[shape],
        finishes[(i * 3 + row) % finishes.length],
        (column - 3) * 0.445,
        0.13,
        (row - 2) * 0.41,
      ),
    );
  });
  return g;
}

/** 4. Checkout: card, receipt and a keypad. */
function checkout(m: Materials) {
  const g = new THREE.Group();
  g.add(mesh(slab(W, D, 0.12, 0.24), m.ceramic));

  const card = new THREE.Group();
  card.add(mesh(slab(1.62, 1.02, 0.05, 0.1, 0.012), m.orange));
  const cardFace = new THREE.Mesh(
    face(1.6, 1, 0.09),
    physical({ map: cardTexture(), color: "#d2d2d2", roughness: 0.5, metalness: 0, clearcoat: 0.3, clearcoatRoughness: 0.25, envMapIntensity: 0.2 }),
  );
  cardFace.position.y = 0.052;
  cardFace.receiveShadow = true;
  card.add(cardFace, mesh(slab(0.24, 0.19, 0.02, 0.04, 0.006), m.gold, -0.52, 0.05, -0.16));
  card.position.set(-0.62, 0.26, 0.24);
  card.rotation.set(0.1, 0.2, 0.05);
  g.add(card);

  const receipt = new THREE.Mesh(
    face(0.78, 1.34, 0.02),
    physical({ map: receiptTexture(), roughness: 0.85, side: THREE.DoubleSide }),
  );
  receipt.position.set(-0.98, 0.14, -0.3);
  receipt.rotation.y = 0.36;
  receipt.castShadow = receipt.receiveShadow = true;
  g.add(receipt);

  g.add(mesh(slab(1.06, 1.5, 0.16, 0.14), m.graphite, 0.98, 0.12, 0));
  const key = slab(0.22, 0.2, 0.07, 0.05);
  for (let i = 0; i < 12; i++) {
    const finish = i === 9 ? m.orange : i === 11 ? m.blue : m.aluminium;
    g.add(mesh(key, finish, 0.68 + (i % 3) * 0.3, 0.27, -0.42 + Math.floor(i / 3) * 0.3));
  }
  return g;
}

/** 5. Custom apps: a working circuit board. */
function apps(m: Materials) {
  const g = new THREE.Group();
  g.add(mesh(slab(W, D, 0.09, 0.24), physical({ color: "#06382c", roughness: 0.5, metalness: 0.2, clearcoat: 0.3, envMapIntensity: 0.5 })));
  const board = new THREE.Mesh(
    face(W - 0.06, D - 0.06, 0.21),
    physical({ map: boardTexture(), roughness: 0.5, metalness: 0.25, clearcoat: 0.35, clearcoatRoughness: 0.3, envMapIntensity: 0.45 }),
  );
  board.position.y = 0.092;
  board.receiveShadow = true;
  g.add(board);

  const chip = (w: number, d: number, x: number, z: number, pins: number) => {
    g.add(mesh(slab(w, d, 0.12, 0.03, 0.012), m.ink, x, 0.12, z));
    const leg = new THREE.BoxGeometry(0.03, 0.03, 0.07);
    for (let i = 0; i < pins; i++) {
      const px = x - w / 2 + (w * (i + 0.5)) / pins;
      g.add(mesh(leg, m.gold, px, 0.115, z - d / 2 - 0.03));
      g.add(mesh(leg, m.gold, px, 0.115, z + d / 2 + 0.03));
    }
  };
  chip(0.92, 0.92, -0.18, 0.02, 9);
  g.add(mesh(slab(0.62, 0.62, 0.05, 0.05, 0.01), m.aluminium, -0.18, 0.235, 0.02));
  chip(0.6, 0.34, 1.08, -0.62, 6);
  chip(0.6, 0.34, 1.08, -0.02, 6);
  chip(0.5, 0.3, -1.22, 0.7, 5);
  const can = new THREE.CylinderGeometry(0.12, 0.12, 0.3, 32).translate(0, 0.15, 0);
  [-1.45, -1.12].forEach((x) => g.add(mesh(can, m.aluminium, x, 0.1, -0.78)));
  g.add(mesh(can, m.blue, -1.45, 0.1, -0.42));
  const led = new THREE.SphereGeometry(0.045, 20, 16);
  ["#53ffb0", "#53ffb0", "#ffc02e"].forEach((color, i) => {
    const light = new THREE.Mesh(led, new THREE.MeshBasicMaterial({ color, toneMapped: false }));
    light.position.set(0.86 + i * 0.22, 0.13, 0.62);
    g.add(light);
  });
  g.add(mesh(slab(0.9, 0.2, 0.13, 0.03), m.gold, 1.08, 0.09, 0.94));
  return g;
}

/** 6. Business systems: the base, with lines running out to everything else. */
function systems(m: Materials) {
  const g = new THREE.Group();
  g.add(mesh(slab(W, D, 0.2, 0.24, 0.035), m.graphite));
  const runs: Array<[number, THREE.Material, number, number]> = [
    [-0.74, m.copper, 0.085, 0.12],
    [-0.36, m.blue, 0.06, -0.16],
    [0.02, m.copper, 0.085, 0.14],
    [0.4, m.orange, 0.06, -0.14],
    [0.76, m.copper, 0.085, -0.1],
  ];
  for (const [z, finish, radius, bend] of runs) {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.25, 0.3, z + bend),
      new THREE.Vector3(-1.5, 0.3, z + bend * 0.6),
      new THREE.Vector3(-0.6, 0.31, z),
      new THREE.Vector3(0.6, 0.31, z),
      new THREE.Vector3(1.5, 0.3, z - bend * 0.6),
      new THREE.Vector3(2.25, 0.3, z - bend),
    ]);
    g.add(mesh(new THREE.TubeGeometry(curve, 90, radius, 20, false), finish));
    for (const end of [-2.25, 2.25]) {
      const cap = mesh(
        new THREE.CylinderGeometry(radius * 1.6, radius * 1.6, 0.16, 32).rotateZ(Math.PI / 2),
        m.aluminium,
        end,
        0.3,
        end < 0 ? z + bend : z - bend,
      );
      g.add(cap);
    }
  }
  [-0.92, 0.92].forEach((x) =>
    g.add(mesh(slab(0.3, 2, 0.32, 0.08, 0.025), m.aluminium, x, 0.16, 0)),
  );
  return g;
}

/** A dark photo studio: long softboxes that draw highlights along the edges. */
function studio(renderer: THREE.WebGLRenderer) {
  const room = new THREE.Scene();
  room.background = new THREE.Color("#3a3e4a");
  const strip = (
    color: string,
    power: number,
    size: [number, number],
    position: [number, number, number],
  ) => {
    const light = new THREE.Mesh(
      new THREE.PlaneGeometry(...size),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(color).multiplyScalar(power),
        side: THREE.DoubleSide,
      }),
    );
    light.position.set(...position);
    light.lookAt(0, 0, 0);
    room.add(light);
  };
  strip("#ffffff", 5.5, [11, 5], [-1, 8, -4]);
  strip("#e9efff", 1.5, [12, 6], [0, 9, 5]);
  strip("#ffffff", 5, [1.2, 8], [7, 3, 5]);
  strip("#5b8cff", 11, [2, 9], [-8, 1, 2]);
  strip("#ff9a5c", 9, [2, 9], [6, -1, -7]);
  strip("#ffffff", 3, [9, 1], [0, 2, 9]);
  const generator = new THREE.PMREMGenerator(renderer);
  const target = generator.fromScene(room, 0.025);
  generator.dispose();
  return target.texture;
}

export function createStackScene({
  canvas,
  screenTexture,
  still,
  onFrame,
  onTooSlow,
}: {
  canvas: HTMLCanvasElement;
  screenTexture: THREE.Texture;
  /** No idle movement, and changes happen at once. */
  still: boolean;
  onFrame: (anchors: Anchor[], opened: number) => void;
  /** Called once if this device can't keep up. The page then shows a still. */
  onTooSlow?: () => void;
}): StackScene {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;

  const scene = new THREE.Scene();
  scene.environment = studio(renderer);
  const camera = new THREE.PerspectiveCamera(24, 1, 1, 180);

  const key = new THREE.DirectionalLight("#fff4e6", 2.4);
  key.position.set(3.2, 11, 3.4);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.radius = 5;
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.02;
  Object.assign(key.shadow.camera, { left: -4, right: 4, top: 6, bottom: -6, near: 1, far: 24 });
  const cool = new THREE.DirectionalLight("#6f9bff", 1.8);
  cool.position.set(-7, 2.5, 3);
  const warm = new THREE.DirectionalLight("#ffab70", 1.5);
  warm.position.set(5, 1, -6);
  scene.add(key, cool, warm);

  const m = materials();
  const layers = [
    storefront(m, screenTexture),
    mobile(m),
    parts(m),
    checkout(m),
    apps(m),
    systems(m),
  ];
  scene.add(...layers);

  // Everything eases towards these.
  const now = { y: new Array(LAYER_COUNT).fill(0), look: 0, distance: 0, yaw: 0.66, pitch: 0.42, open: 0, shiftX: 0, shiftY: 0 };
  const pointer = { x: 0, y: 0 };
  let focused = -1;
  let assembled = !still;
  const offset = { x: 0, y: 0, zoom: 1 };
  let placed = false;
  let visible = true;
  let frame = 0;
  let last = 0;
  let clock = 0;
  let idle = false;
  let drawn = 0;
  let counted = 0;
  let total = 0;
  let detail = 1;

  const restY = (index: number) => {
    const slot = (LAYER_COUNT - 1) / 2 - index;
    if (assembled) return slot * 0.42;
    if (focused < 0) return slot * 0.98;
    // Lift what's above the open layer out of the way.
    return slot * 0.98 + (index < focused ? 3.3 : 0);
  };

  /**
   * Lower the resolution until the animation is smooth. If it's still far too
   * slow at the lowest setting, hand over to the still image. The first frames
   * compile shaders, and gaps over 400ms are a background tab, so neither count.
   */
  function watchSpeed(gap: number) {
    if (!last || idle || ++drawn < 8 || gap > 400) return;
    total += gap;
    if (++counted < 18) return;
    const average = total / counted;
    counted = total = 0;
    if (average > 90 && detail < 0.6) {
      visible = false;
      onTooSlow?.();
    } else if (average > 24 && detail > 0.55) {
      detail -= 0.15;
      resize();
    }
  }

  const anchorPoint = new THREE.Vector3();
  function render(time: number) {
    frame = 0;
    // When only the gentle idle sway is left, half the frames are enough.
    if (idle && time - last < 28) return request();
    watchSpeed(time - last);
    if (!visible) return;
    const delta = Math.min(0.05, last ? (time - last) / 1000 : 0.016);
    last = time;
    clock += delta;
    const ease = still ? 1 : 1 - Math.exp(-delta * 4.2);
    let moving = false;
    const step = (from: number, to: number, rate = ease) => {
      if (Math.abs(to - from) < 0.0006) return to;
      moving = true;
      return from + (to - from) * rate;
    };

    layers.forEach((layer, index) => {
      now.y[index] = step(now.y[index], restY(index));
      layer.position.y = now.y[index];
    });
    if (moving) renderer.shadowMap.needsUpdate = true;

    now.open = step(now.open, assembled ? 0 : 1);
    now.look = step(now.look, focused < 0 ? 0.1 : (LAYER_COUNT - 1) / 2 * 0.98 - focused * 0.98 + 0.1);
    now.distance = step(now.distance, (focused < 0 ? 17.4 : 11.8) / offset.zoom);
    now.shiftX = step(now.shiftX, offset.x);
    now.shiftY = step(now.shiftY, offset.y);
    const sway = still ? 0 : Math.sin(clock * 0.35) * 0.05;
    now.yaw = step(now.yaw, (focused < 0 ? 0.66 : 0.5) + pointer.x * 0.16, ease * 0.7);
    now.pitch = step(now.pitch, (focused < 0 ? 0.42 : 0.66) + pointer.y * 0.08, ease * 0.7);

    const yaw = now.yaw + sway;
    camera.position.set(
      Math.sin(yaw) * Math.cos(now.pitch) * now.distance,
      now.look + Math.sin(now.pitch) * now.distance,
      Math.cos(yaw) * Math.cos(now.pitch) * now.distance,
    );
    camera.lookAt(0, now.look, 0);
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    camera.setViewOffset(width, height, -now.shiftX * width, -now.shiftY * height, width, height);
    renderer.render(scene, camera);

    onFrame(
      layers.map((layer) => {
        anchorPoint.set(W / 2, layer.position.y + 0.06, -D / 2).project(camera);
        return {
          x: (anchorPoint.x * 0.5 + 0.5) * width,
          y: (-anchorPoint.y * 0.5 + 0.5) * height,
        };
      }),
      now.open,
    );
    idle = !moving;
    if (visible && (moving || !still)) request();
    else last = 0;
  }

  function request() {
    if (!frame && visible) frame = requestAnimationFrame(render);
  }

  function resize() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, width < 800 ? 2 : 1.6) * detail);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    request();
  }

  renderer.shadowMap.needsUpdate = true;
  resize();

  return {
    focus(index) {
      focused = index;
      request();
    },
    assemble(value) {
      assembled = value;
      request();
    },
    pointer(x, y) {
      pointer.x = x;
      pointer.y = y;
      request();
    },
    place(x, y, zoom) {
      Object.assign(offset, { x, y, zoom });
      if (!placed) {
        // The first position is where it starts, not somewhere to glide to.
        placed = true;
        Object.assign(now, { shiftX: x, shiftY: y, distance: 17.4 / zoom });
        for (let i = 0; i < LAYER_COUNT; i++) now.y[i] = restY(i);
      }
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
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          for (const material of [object.material].flat() as THREE.MeshPhysicalMaterial[]) {
            material.map?.dispose();
            material.dispose();
          }
        }
      });
      scene.environment?.dispose();
      renderer.dispose();
    },
  };
}
