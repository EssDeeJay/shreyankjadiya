import * as THREE from "three";

/** Textures drawn in code, so the scene needs no image downloads of its own. */
function canvasTexture(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D) => void,
) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext("2d")!);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function box(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill: string | CanvasGradient,
) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

/** A shopping app: header, hero, product grid, tab bar. */
export function phoneTexture(accent: string, second: string) {
  return canvasTexture(360, 760, (ctx) => {
    box(ctx, 0, 0, 360, 760, 0, "#f4f6fb");
    box(ctx, 24, 56, 150, 22, 11, "#10131c");
    box(ctx, 296, 46, 40, 40, 20, "#dfe4ef");
    const hero = ctx.createLinearGradient(24, 110, 336, 300);
    hero.addColorStop(0, accent);
    hero.addColorStop(1, second);
    box(ctx, 24, 110, 312, 190, 26, hero);
    box(ctx, 48, 214, 130, 20, 10, "#ffffff");
    box(ctx, 48, 246, 84, 28, 14, "#10131c");
    const tiles = ["#ffd9b8", "#cfe3ff", "#d3f2df", "#ffe9a8"];
    tiles.forEach((tile, i) => {
      const x = 24 + (i % 2) * 162;
      const y = 326 + Math.floor(i / 2) * 176;
      box(ctx, x, y, 150, 110, 20, tile);
      box(ctx, x, y + 122, 96, 13, 6, "#10131c");
      box(ctx, x, y + 143, 56, 11, 5, "#98a0b3");
    });
    box(ctx, 0, 690, 360, 70, 0, "#ffffff");
    [50, 137, 224, 310].forEach((x, i) =>
      box(ctx, x - 13, 706, 26, 26, 9, i === 0 ? accent : "#c4cad8"),
    );
  });
}

/** Circuit board: gold traces that turn at 45 degrees and end in pads. */
export function boardTexture() {
  return canvasTexture(1024, 692, (ctx) => {
    box(ctx, 0, 0, 1024, 692, 0, "#042c22");
    let seed = 7;
    const random = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    for (let i = 0; i < 74; i++) {
      let x = Math.round((random() * 1024) / 24) * 24;
      let y = Math.round((random() * 692) / 24) * 24;
      ctx.strokeStyle = i % 5 === 0 ? "#f1c766" : "#1f8a68";
      ctx.lineWidth = i % 5 === 0 ? 5 : 4;
      ctx.beginPath();
      ctx.moveTo(x, y);
      const start = [x, y];
      const flip = random() > 0.5 ? 1 : -1;
      for (let step = 0; step < 3; step++) {
        const length = 40 + Math.round(random() * 5) * 24;
        if (step % 2 === 0) x += length * flip;
        else {
          x += 36 * flip;
          y += 36 * (random() > 0.5 ? 1 : -1);
        }
        ctx.lineTo(x, y);
      }
      ctx.stroke();
      for (const [px, py] of [start, [x, y]]) {
        ctx.fillStyle = "#f1c766";
        ctx.beginPath();
        ctx.arc(px, py, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#04251d";
        ctx.beginPath();
        ctx.arc(px, py, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  });
}

/** Payment card face. */
export function cardTexture() {
  return canvasTexture(860, 540, (ctx) => {
    const face = ctx.createLinearGradient(0, 0, 860, 540);
    face.addColorStop(0, "#ff7a2a");
    face.addColorStop(0.55, "#f23a1d");
    face.addColorStop(1, "#a5122e");
    box(ctx, 0, 0, 860, 540, 0, face);
    ctx.globalAlpha = 0.16;
    ctx.fillStyle = "#ffffff";
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.arc(820, 40, 150 + i * 105, 0, Math.PI * 2);
      ctx.lineWidth = 34;
      ctx.strokeStyle = "#ffffff";
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    for (let g = 0; g < 4; g++)
      for (let d = 0; d < 4; d++)
        box(ctx, 64 + g * 186 + d * 36, 330, 22, 22, 11, "#ffffff");
    box(ctx, 64, 424, 250, 26, 13, "#ffffffcc");
    box(ctx, 660, 424, 130, 26, 13, "#ffffffcc");
  });
}

/** Paper receipt. */
export function receiptTexture() {
  return canvasTexture(420, 720, (ctx) => {
    box(ctx, 0, 0, 420, 720, 0, "#fbfaf6");
    box(ctx, 130, 48, 160, 26, 8, "#1b1c20");
    [140, 196, 252, 308].forEach((y, i) => {
      box(ctx, 40, y, [170, 130, 190, 110][i], 16, 6, "#8b8f99");
      box(ctx, 320, y, 60, 16, 6, "#8b8f99");
    });
    box(ctx, 40, 372, 340, 4, 2, "#c9ccd3");
    box(ctx, 40, 404, 110, 26, 8, "#1b1c20");
    box(ctx, 284, 404, 96, 26, 8, "#1b1c20");
    let x = 60;
    let i = 0;
    while (x < 356) {
      const w = [4, 8, 3, 6, 10, 4, 5][i++ % 7];
      box(ctx, x, 500, w, 140, 0, "#1b1c20");
      x += w + [5, 4, 7, 4, 6][i % 5];
    }
  });
}
