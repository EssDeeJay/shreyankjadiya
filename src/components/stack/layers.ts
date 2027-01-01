import * as THREE from "three";
import { D, W, face, mesh, physical, screen, slab, type Materials } from "./kit";
import {
  agentTexture,
  boardTexture,
  cardTexture,
  gridTexture,
  iconTexture,
  logTexture,
  phoneTexture,
  wordTexture,
  type NodeIcon,
} from "./textures";

/**
 * The six layers, top to bottom. Their order matches LAYERS in
 * src/data/profile.ts: what people talk to is on top, what keeps it all under
 * control is at the bottom.
 */
export type Pulse = { object: THREE.Mesh; curve: THREE.Curve<THREE.Vector3>; offset: number };

function decal(map: THREE.Texture, w: number, d: number, x: number, y: number, z: number) {
  const object = new THREE.Mesh(
    face(w, d, 0.001),
    new THREE.MeshBasicMaterial({ map, transparent: true, toneMapped: false, depthWrite: false }),
  );
  object.position.set(x, y, z);
  return object;
}

const glow = (color: string) => new THREE.MeshBasicMaterial({ color, toneMapped: false });

/** 1. AI agents: a display with a working conversation. */
function agents(m: Materials, font: string) {
  const g = new THREE.Group();
  g.add(mesh(slab(W, D, 0.13, 0.24), m.aluminium));
  g.add(mesh(slab(W - 0.07, D - 0.07, 0.03, 0.21, 0.01), m.ink, 0, 0.118));
  g.add(screen(face(W - 0.22, D - 0.22, 0.14), agentTexture(font), 0.152));
  return g;
}

/** 2. Workflow automation: nodes on a canvas, with data moving between them. */
function workflows(m: Materials, pulses: Pulse[]) {
  const g = new THREE.Group();
  g.add(mesh(slab(W, D, 0.12, 0.24), m.graphite));
  const grid = new THREE.Mesh(
    face(W - 0.14, D - 0.14, 0.19),
    physical({ map: gridTexture(), roughness: 0.9, metalness: 0, envMapIntensity: 0.3, specularIntensity: 0.3 }),
  );
  grid.position.y = 0.122;
  grid.receiveShadow = true;
  g.add(grid);

  const nodes: Array<[number, number, number, THREE.Material, NodeIcon, string]> = [
    [-1.28, 0, 0.56, m.orange, "bolt", "#ffffff"],
    [-0.42, -0.66, 0.52, m.ceramic, "person", "#1b2030"],
    [-0.42, 0.66, 0.52, m.ceramic, "document", "#1b2030"],
    [0.46, 0, 0.74, m.blue, "spark", "#ffffff"],
    [1.3, -0.66, 0.52, m.yellow, "tag", "#1b2030"],
    [1.3, 0.66, 0.52, m.ceramic, "chat", "#1b2030"],
  ];
  for (const [x, z, size, finish, icon, color] of nodes) {
    g.add(mesh(slab(size, size, 0.18, 0.13, 0.03), finish, x, 0.13, z));
    g.add(decal(iconTexture(icon, color), size * 0.66, size * 0.66, x, 0.314, z));
  }

  const wire = physical({
    color: "#9dbcff",
    emissive: "#4f86ff",
    emissiveIntensity: 0.7,
    roughness: 0.3,
    metalness: 0.2,
  });
  const links: Array<[number, number]> = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5]];
  links.forEach(([from, to], i) => {
    const [ax, az, as] = nodes[from];
    const [bx, bz, bs] = nodes[to];
    const start = new THREE.Vector3(ax + as / 2 - 0.02, 0.21, az);
    const end = new THREE.Vector3(bx - bs / 2 + 0.02, 0.21, bz);
    const bend = (end.x - start.x) * 0.55;
    const curve = new THREE.CubicBezierCurve3(
      start,
      start.clone().add(new THREE.Vector3(bend, 0, 0)),
      end.clone().add(new THREE.Vector3(-bend, 0, 0)),
      end,
    );
    g.add(mesh(new THREE.TubeGeometry(curve, 32, 0.026, 10, false), wire));
    const object = new THREE.Mesh(new THREE.SphereGeometry(0.062, 18, 14), glow("#ffd9a0"));
    object.userData.live = true;
    g.add(object);
    pulses.push({ object, curve, offset: [0, 0.12, 0.34, 0.46, 0.68, 0.8][i] });
  });
  return g;
}

/** 3. Custom integrations: a circuit board that joins everything up. */
function integrations(m: Materials) {
  const g = new THREE.Group();
  g.add(mesh(slab(W, D, 0.09, 0.24), physical({ color: "#06382c", roughness: 0.5, metalness: 0.2, clearcoat: 0.3, envMapIntensity: 0.5 })));
  const board = new THREE.Mesh(
    face(W - 0.06, D - 0.06, 0.21),
    physical({ map: boardTexture(), roughness: 0.7, metalness: 0.1, clearcoat: 0.25, clearcoatRoughness: 0.4, envMapIntensity: 0.4, specularIntensity: 0.4 }),
  );
  board.position.y = 0.092;
  board.receiveShadow = true;
  g.add(board);

  const leg = new THREE.BoxGeometry(0.03, 0.03, 0.07);
  const chip = (w: number, d: number, x: number, z: number, pins: number) => {
    g.add(mesh(slab(w, d, 0.12, 0.03, 0.012), m.ink, x, 0.12, z));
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
  g.add(mesh(can, m.aluminium, -1.45, 0.1, -0.78), mesh(can, m.aluminium, -1.12, 0.1, -0.78));
  g.add(mesh(can, m.blue, -1.45, 0.1, -0.42));
  const led = new THREE.SphereGeometry(0.045, 20, 16);
  const green = glow("#53ffb0");
  const amber = glow("#ffc02e");
  [green, green, amber].forEach((color, i) => {
    const light = new THREE.Mesh(led, color);
    light.position.set(0.86 + i * 0.22, 0.13, 0.62);
    g.add(light);
  });
  g.add(mesh(slab(0.9, 0.2, 0.13, 0.03), m.gold, 1.08, 0.09, 0.94));
  return g;
}

/** 4. Salesforce and SAP: two systems of record, piped together. */
function records(m: Materials, font: string) {
  const g = new THREE.Group();
  const plate = physical({ color: "#1450d8", metalness: 0.2, roughness: 0.62, clearcoat: 0.3, clearcoatRoughness: 0.5, envMapIntensity: 0.45 });
  g.add(mesh(slab(W, D, 0.14, 0.24), plate));

  const disc = new THREE.CylinderGeometry(0.5, 0.5, 0.17, 56).translate(0, 0.085, 0);
  const band = new THREE.CylinderGeometry(0.455, 0.455, 0.07, 48).translate(0, 0.035, 0);
  for (let i = 0; i < 3; i++) {
    g.add(mesh(disc, m.ceramic, -0.9, 0.14 + i * 0.24, -0.26));
    if (i < 2) g.add(mesh(band, m.blue, -0.9, 0.31 + i * 0.24, -0.26));
  }

  const unit = slab(1.12, 0.96, 0.19, 0.07);
  const slot = new THREE.BoxGeometry(0.5, 0.045, 0.02);
  const lamp = new THREE.BoxGeometry(0.06, 0.05, 0.02);
  const green = glow("#53ffb0");
  for (let i = 0; i < 3; i++) {
    const y = 0.14 + i * 0.235;
    g.add(mesh(unit, m.graphite, 0.9, y, -0.26));
    g.add(mesh(slot, m.ink, 0.74, y + 0.1, 0.222));
    for (let n = 0; n < 3; n++) {
      const light = new THREE.Mesh(lamp, green);
      light.position.set(1.16 + n * 0.1, y + 0.1, 0.222);
      g.add(light);
    }
  }

  g.add(decal(wordTexture("Salesforce", font), 1.3, 0.26, -0.9, 0.144, 0.76));
  g.add(decal(wordTexture("SAP", font), 1.3, 0.26, 0.9, 0.144, 0.76));

  const run = (points: Array<[number, number, number]>, radius: number, finish: THREE.Material) => {
    const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
    g.add(mesh(new THREE.TubeGeometry(curve, 70, radius, 18, false), finish));
  };
  run([[-0.46, 0.5, -0.42], [-0.1, 0.52, -0.42], [0.1, 0.52, -0.42], [0.4, 0.5, -0.42]], 0.07, m.copper);
  run([[-0.46, 0.27, -0.06], [-0.1, 0.27, 0.02], [0.1, 0.27, 0.02], [0.4, 0.27, -0.06]], 0.07, m.orange);
  const cap = (x: number, z: number, radius: number) =>
    g.add(mesh(new THREE.CylinderGeometry(radius, radius, 0.15, 30).rotateZ(Math.PI / 2), m.aluminium, x, 0.3, z));
  run([[-1.36, 0.28, -0.44], [-1.7, 0.3, -0.44], [-2.2, 0.3, -0.44]], 0.075, m.copper);
  run([[-1.36, 0.28, -0.1], [-1.7, 0.3, -0.06], [-2.2, 0.3, 0]], 0.055, m.yellow);
  run([[1.44, 0.28, -0.44], [1.75, 0.3, -0.44], [2.2, 0.3, -0.44]], 0.075, m.copper);
  run([[1.44, 0.28, -0.1], [1.75, 0.3, -0.06], [2.2, 0.3, 0]], 0.055, m.orange);
  cap(-2.2, -0.44, 0.12);
  cap(-2.2, 0, 0.09);
  cap(2.2, -0.44, 0.12);
  cap(2.2, 0, 0.09);
  return g;
}

/** 5. Commerce: a real store, an app and a payment card. */
function commerce(m: Materials, store: THREE.Texture) {
  const g = new THREE.Group();
  g.add(mesh(slab(W, D, 0.12, 0.24), m.ceramic));

  const tablet = new THREE.Group();
  tablet.add(mesh(slab(2.14, 1.14, 0.1, 0.12), m.aluminium));
  tablet.add(mesh(slab(2.1, 1.1, 0.02, 0.105, 0.008), m.ink, 0, 0.092));
  tablet.add(screen(face(2, 1, 0.07), store, 0.115));
  tablet.position.set(-0.52, 0.12, -0.42);
  tablet.rotation.y = 0.04;
  g.add(tablet);

  const phone = new THREE.Group();
  phone.add(mesh(slab(0.84, 1.7, 0.1, 0.14), m.aluminium));
  phone.add(mesh(slab(0.8, 1.66, 0.02, 0.125, 0.008), m.ink, 0, 0.092));
  phone.add(screen(face(0.75, 1.6, 0.1), phoneTexture("#1557ff", "#35c8ff"), 0.115, 0.96));
  phone.position.set(1.12, 0.12, 0.04);
  phone.rotation.y = -0.1;
  g.add(phone);

  const card = new THREE.Group();
  card.add(mesh(slab(1.14, 0.72, 0.045, 0.08, 0.012), m.orange));
  const front = new THREE.Mesh(
    face(1.12, 0.7, 0.07),
    physical({ map: cardTexture(), color: "#d2d2d2", roughness: 0.5, clearcoat: 0.3, clearcoatRoughness: 0.25, envMapIntensity: 0.2 }),
  );
  front.position.y = 0.047;
  front.receiveShadow = true;
  card.add(front, mesh(slab(0.17, 0.13, 0.016, 0.03, 0.005), m.gold, -0.36, 0.046, -0.11));
  card.position.set(-0.62, 0.16, 0.66);
  card.rotation.set(0.05, 0.14, 0.03);
  g.add(card);
  return g;
}

/** 6. Control: run log, switches and a dial. */
function control(m: Materials, font: string) {
  const g = new THREE.Group();
  g.add(mesh(slab(W, D, 0.22, 0.24, 0.035), m.graphite));
  g.add(mesh(slab(1.66, 1.86, 0.08, 0.13), m.ink, -0.74, 0.2, 0));
  const log = screen(face(1.56, 1.76, 0.09), logTexture(font), 0.283);
  log.position.x = -0.74;
  g.add(log);

  const collar = new THREE.CylinderGeometry(0.13, 0.14, 0.06, 36).translate(0, 0.03, 0);
  const lever = new THREE.CapsuleGeometry(0.045, 0.2, 6, 16).translate(0, 0.15, 0);
  for (let i = 0; i < 4; i++) {
    const x = 0.36 + i * 0.36;
    g.add(mesh(collar, m.aluminium, x, 0.22, -0.72));
    const stick = mesh(lever, i === 2 ? m.orange : m.aluminium, x, 0.25, -0.72);
    stick.rotation.x = i === 2 ? 0.45 : -0.45;
    g.add(stick);
  }

  g.add(mesh(new THREE.CylinderGeometry(0.43, 0.46, 0.07, 64).translate(0, 0.035, 0), m.ink, 1.16, 0.22, 0.16));
  g.add(mesh(new THREE.CylinderGeometry(0.33, 0.36, 0.22, 64).translate(0, 0.11, 0), m.aluminium, 1.16, 0.28, 0.16));
  const mark = mesh(slab(0.05, 0.22, 0.02, 0.02, 0.005), m.orange, 1.16 + 0.11, 0.5, 0.16 - 0.14);
  mark.rotation.y = -0.66;
  g.add(mark);
  g.add(mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.05, 48).translate(0, 0.025, 0), m.aluminium, 0.44, 0.22, 0.16));
  g.add(mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.13, 48).translate(0, 0.065, 0), m.orange, 0.44, 0.24, 0.16));

  const bar = slab(0.12, 0.2, 0.05, 0.03, 0.008);
  const green = glow("#53ffb0");
  const amber = glow("#ffc02e");
  for (let i = 0; i < 8; i++) {
    const light = new THREE.Mesh(bar, i < 6 ? green : amber);
    light.position.set(0.32 + i * 0.165, 0.215, 0.88);
    g.add(light);
  }
  return g;
}

export function buildLayers(m: Materials, store: THREE.Texture, font: string, pulses: Pulse[]) {
  return [
    agents(m, font),
    workflows(m, pulses),
    integrations(m),
    records(m, font),
    commerce(m, store),
    control(m, font),
  ];
}
