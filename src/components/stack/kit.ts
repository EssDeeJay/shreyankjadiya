import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/** Shapes, finishes and lighting shared by the six layers. */
export const W = 3.5;
export const D = 2.36;

export function slab(w: number, d: number, h: number, r: number, bevel = 0.02) {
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
export function face(w: number, d: number, r: number) {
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

export const physical = (options: THREE.MeshPhysicalMaterialParameters) =>
  new THREE.MeshPhysicalMaterial(options);

export function materials() {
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

export type Materials = ReturnType<typeof materials>;

export function mesh(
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

export function screen(geometry: THREE.BufferGeometry, map: THREE.Texture, y: number, level = 1) {
  const object = new THREE.Mesh(
    geometry,
    new THREE.MeshBasicMaterial({ map, toneMapped: false, color: new THREE.Color(level, level, level) }),
  );
  object.position.y = y;
  return object;
}

/**
 * Joins every piece of a layer that shares a finish into one mesh. A layer
 * goes from dozens of draw calls to a handful, which is what keeps scrolling
 * smooth on phones and laptops. Anything marked `live` stays separate.
 */
export function bake(group: THREE.Group) {
  group.updateMatrixWorld(true);
  const batches = new Map<THREE.Material, THREE.BufferGeometry[]>();
  const live: THREE.Object3D[] = [];
  group.traverse((object) => {
    if (object.userData.live) live.push(object);
    if (!(object instanceof THREE.Mesh) || object.userData.live) return;
    const source = object.geometry as THREE.BufferGeometry;
    const geometry = source.index ? source.toNonIndexed() : source.clone();
    for (const name of Object.keys(geometry.attributes))
      if (!["position", "normal", "uv"].includes(name)) geometry.deleteAttribute(name);
    geometry.applyMatrix4(object.matrixWorld);
    const batch = batches.get(object.material) ?? [];
    batch.push(geometry);
    batches.set(object.material, batch);
  });
  const baked = new THREE.Group();
  for (const [material, geometries] of batches) {
    const merged = mergeGeometries(geometries);
    geometries.forEach((geometry) => geometry.dispose());
    const flat = material instanceof THREE.MeshBasicMaterial || material.transparent;
    const object = new THREE.Mesh(merged, material);
    object.castShadow = !flat;
    object.receiveShadow = !flat;
    baked.add(object);
  }
  for (const object of live) baked.add(object);
  return baked;
}

/** A dark photo studio: long softboxes that draw highlights along the edges. */
export function studio(renderer: THREE.WebGLRenderer) {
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
