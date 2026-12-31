import { PARTS, type PartId } from "@/data/parts";
import type { CSSProperties } from "react";

/**
 * An exploded view of an online store, drawn as real projected geometry.
 *
 * Each layer is a flat plate with blocks standing on it. Coordinates are in
 * plate space (x along the right edge, y along the left edge, z up) and
 * `project` turns them into screen space. It renders on the server as plain
 * SVG: the exploding and highlighting are CSS, driven by --gap and data
 * attributes on the wrapper.
 */
const PLATE_W = 300;
const PLATE_D = 200;
const PLATE_T = 12;
const CX = 0.9;
const CY = 0.31;

type Fill =
  | "red"
  | "green"
  | "sky"
  | "white"
  | "indigo"
  | "ink"
  | "marigold";

/** Top, front-left and front-right faces. Flat colours, no gradients. */
const FACES: Record<Fill, [string, string, string]> = {
  red: ["#E5382D", "#C22A20", "#9F2018"],
  green: ["#12A56B", "#0D8656", "#096843"],
  sky: ["#4DC3F0", "#2BA4D3", "#1B84AE"],
  white: ["#FFFFFF", "#E2E4F4", "#C4C8E3"],
  indigo: ["#3038D6", "#232AAE", "#191F86"],
  ink: ["#2A2965", "#1D1C4B", "#141336"],
  marigold: ["#FFC533", "#EBA50F", "#C78800"],
};

const PLATE_FILL: Record<PartId, Fill> = {
  1: "red",
  2: "green",
  3: "sky",
  4: "white",
  5: "indigo",
  6: "ink",
};

type Block = {
  x: number;
  y: number;
  w: number;
  d: number;
  h: number;
  z?: number;
  fill: Fill;
};

function project(x: number, y: number, z: number): [number, number] {
  return [(x - y) * CX, (x + y) * CY - z];
}

function points(...coords: Array<[number, number, number]>) {
  return coords
    .map(([x, y, z]) => project(x, y, z).map((n) => n.toFixed(1)).join(","))
    .join(" ");
}

function Prism({ x, y, w, d, h, z = 0, fill }: Block) {
  const [top, left, right] = FACES[fill];
  const t = z + h;
  return (
    <>
      <polygon
        fill={left}
        points={points([x, y + d, t], [x + w, y + d, t], [x + w, y + d, z], [x, y + d, z])}
      />
      <polygon
        fill={right}
        points={points([x + w, y, t], [x + w, y + d, t], [x + w, y + d, z], [x + w, y, z])}
      />
      <polygon
        fill={top}
        points={points([x, y, t], [x + w, y, t], [x + w, y + d, t], [x, y + d, t])}
      />
    </>
  );
}

const row = (count: number, make: (i: number) => Block) =>
  Array.from({ length: count }, (_, i) => make(i));

/** What stands on each plate. Listed back to front so nearer blocks draw last. */
const CONTENTS: Record<PartId, Block[]> = {
  // A storefront page: header, hero, copy, product row.
  1: [
    { x: 14, y: 14, w: 272, d: 172, h: 5, fill: "white" },
    { x: 24, y: 22, w: 252, d: 14, h: 4, z: 5, fill: "ink" },
    { x: 24, y: 46, w: 150, d: 62, h: 12, z: 5, fill: "marigold" },
    { x: 188, y: 50, w: 88, d: 10, h: 3, z: 5, fill: "ink" },
    { x: 188, y: 68, w: 70, d: 6, h: 2, z: 5, fill: "indigo" },
    { x: 188, y: 84, w: 48, d: 18, h: 7, z: 5, fill: "red" },
    ...row(4, (i) => ({
      x: 24 + i * 65,
      y: 122,
      w: 54,
      d: 50,
      h: [10, 16, 8, 13][i],
      z: 5,
      fill: (["sky", "green", "indigo", "marigold"] as const)[i],
    })),
  ],
  // A phone, with a notification beside it.
  2: [
    { x: 36, y: 46, w: 196, d: 104, h: 12, fill: "ink" },
    { x: 46, y: 54, w: 176, d: 88, h: 2, z: 12, fill: "white" },
    { x: 54, y: 62, w: 72, d: 72, h: 8, z: 14, fill: "marigold" },
    ...row(6, (i) => ({
      x: 136 + (i % 3) * 28,
      y: 62 + Math.floor(i / 3) * 38,
      w: 20,
      d: 30,
      h: 5,
      z: 14,
      fill: (["red", "sky", "indigo", "sky", "indigo", "green"] as const)[i],
    })),
    { x: 246, y: 26, w: 34, d: 70, h: 18, fill: "red" },
  ],
  // A search box above a tray of parts.
  3: [
    { x: 22, y: 18, w: 204, d: 28, h: 10, fill: "white" },
    { x: 236, y: 18, w: 42, d: 28, h: 10, fill: "indigo" },
    ...row(18, (i) => ({
      x: 22 + (i % 6) * 44,
      y: 64 + Math.floor(i / 6) * 42,
      w: 32,
      d: 28,
      h: [8, 14, 6, 20, 10, 8, 16, 8, 26, 8, 12, 18, 6, 12, 8, 16, 8, 10][i],
      fill: (
        [
          "white", "ink", "white", "marigold", "white", "red",
          "marigold", "white", "red", "white", "ink", "white",
          "white", "red", "white", "ink", "marigold", "white",
        ] as const
      )[i],
    })),
  ],
  // A receipt, a discount tag, and the pay button.
  4: [
    { x: 24, y: 22, w: 128, d: 156, h: 6, fill: "sky" },
    ...row(4, (i) => ({
      x: 36,
      y: 38 + i * 26,
      w: [104, 76, 92, 60][i],
      d: 8,
      h: 3,
      z: 6,
      fill: "ink" as const,
    })),
    { x: 36, y: 148, w: 104, d: 16, h: 5, z: 6, fill: "marigold" },
    { x: 176, y: 26, w: 98, d: 60, h: 18, fill: "red" },
    { x: 190, y: 44, w: 70, d: 10, h: 3, z: 18, fill: "white" },
    { x: 190, y: 62, w: 44, d: 10, h: 3, z: 18, fill: "white" },
    { x: 176, y: 116, w: 98, d: 52, h: 12, fill: "green" },
  ],
  // An admin screen: sidebar, chart, two panels.
  5: [
    { x: 18, y: 18, w: 50, d: 164, h: 8, fill: "white" },
    { x: 84, y: 18, w: 198, d: 70, h: 5, fill: "white" },
    ...row(6, (i) => ({
      x: 98 + i * 30,
      y: 44,
      w: 18,
      d: 24,
      h: [10, 18, 14, 26, 22, 34][i],
      z: 5,
      fill: (["sky", "sky", "sky", "red", "sky", "marigold"] as const)[i],
    })),
    { x: 84, y: 104, w: 92, d: 78, h: 10, fill: "marigold" },
    { x: 190, y: 104, w: 92, d: 78, h: 10, fill: "sky" },
  ],
  // Pipes that run past the edge of the plate, out to other systems.
  6: [
    { x: -26, y: 30, w: 352, d: 20, h: 14, fill: "marigold" },
    { x: 70, y: 22, w: 34, d: 36, h: 22, fill: "white" },
    { x: 210, y: 22, w: 34, d: 36, h: 22, fill: "white" },
    { x: -26, y: 90, w: 352, d: 20, h: 14, fill: "red" },
    { x: 140, y: 82, w: 34, d: 36, h: 22, fill: "white" },
    { x: -26, y: 150, w: 352, d: 20, h: 14, fill: "green" },
    { x: 70, y: 142, w: 34, d: 36, h: 22, fill: "white" },
    { x: 210, y: 142, w: 34, d: 36, h: 22, fill: "white" },
  ],
};

/** Right-hand corner of a plate, where each callout line starts. */
const ANCHOR = project(PLATE_W, 0, -PLATE_T / 2);
const BALLOON_X = 330;

export function StoreDiagram({
  lit,
  labels = true,
  className,
}: {
  /** Parts to show at full strength. Others are ghosted. Omit to light all. */
  lit?: readonly PartId[];
  labels?: boolean;
  className?: string;
}) {
  return (
    <svg
      className={className}
      viewBox={labels ? "-206 -34 820 752" : "-206 -34 580 752"}
      aria-hidden="true"
      focusable="false"
    >
      {[...PARTS].reverse().map((part) => {
        const index = part.id - 1;
        const isLit = !lit || lit.includes(part.id);
        return (
          <g
            key={part.id}
            className="layer"
            data-part={part.id}
            data-lit={isLit}
            style={{ "--i": index } as CSSProperties}
          >
            <g className="layer-body">
              <Prism
                x={0}
                y={0}
                w={PLATE_W}
                d={PLATE_D}
                h={PLATE_T}
                z={-PLATE_T}
                fill={PLATE_FILL[part.id]}
              />
              {CONTENTS[part.id].map((block, i) => (
                <Prism key={i} {...block} />
              ))}
            </g>
            <g className="callout">
              <line
                x1={ANCHOR[0] + 6}
                y1={ANCHOR[1]}
                x2={BALLOON_X - 20}
                y2={ANCHOR[1]}
              />
              <circle cx={BALLOON_X} cy={ANCHOR[1]} r={20} />
              <text
                className="callout-number"
                x={BALLOON_X}
                y={ANCHOR[1] + 8}
                textAnchor="middle"
              >
                {part.id}
              </text>
              {labels && (
                <text className="callout-label" x={BALLOON_X + 34} y={ANCHOR[1] + 8}>
                  {part.name}
                </text>
              )}
            </g>
          </g>
        );
      })}
    </svg>
  );
}
