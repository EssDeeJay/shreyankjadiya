import * as THREE from "three";

/** Textures drawn in code, so the scene downloads almost nothing. */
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

type Fill = string | CanvasGradient;

function box(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill: Fill,
) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

function write(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  size: number,
  fill: string,
  font: string,
  weight = 500,
) {
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.fillStyle = fill;
  ctx.textBaseline = "middle";
  ctx.fillText(text, x, y);
}

/** An AI agent answering a shopper, with the steps it took. */
export function agentTexture(font: string) {
  return canvasTexture(1480, 960, (ctx) => {
    const back = ctx.createLinearGradient(0, 0, 1480, 960);
    back.addColorStop(0, "#10182f");
    back.addColorStop(1, "#0a0d18");
    box(ctx, 0, 0, 1480, 960, 0, back);

    const orb = ctx.createRadialGradient(108, 92, 4, 120, 104, 48);
    orb.addColorStop(0, "#ffffff");
    orb.addColorStop(0.35, "#8fb4ff");
    orb.addColorStop(1, "#1d4fe0");
    ctx.fillStyle = orb;
    ctx.beginPath();
    ctx.arc(120, 104, 42, 0, Math.PI * 2);
    ctx.fill();
    write(ctx, "AI agent", 190, 104, 48, "#f4f5f8", font, 650);

    box(ctx, 650, 180, 750, 122, 40, "#2a63f6");
    write(ctx, "Which battery fits my mower?", 696, 241, 44, "#ffffff", font);

    const steps: Array<[string, string]> = [
      ["Searched the product catalogue", "#53e0a0"],
      ["Read the product documents", "#53e0a0"],
      ["Checked the answer", "#ffc02e"],
    ];
    steps.forEach(([text, color], i) => {
      const y = 372 + i * 92;
      box(ctx, 78, y, 720, 74, 24, "#1b2440");
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(122, y + 37, 13, 0, Math.PI * 2);
      ctx.fill();
      write(ctx, text, 158, y + 38, 36, "#c5cee6", font);
    });

    box(ctx, 78, 672, 930, 206, 40, "#f4f5f8");
    write(ctx, "These two are compatible.", 124, 736, 46, "#0e1118", font, 650);
    write(ctx, "Want me to add one to your cart?", 124, 808, 42, "#4b5264", font);
  });
}

/** Dot grid of a workflow canvas. */
export function gridTexture() {
  return canvasTexture(1024, 690, (ctx) => {
    box(ctx, 0, 0, 1024, 690, 0, "#12151e");
    ctx.fillStyle = "#343b50";
    for (let x = 28; x < 1024; x += 42)
      for (let y = 24; y < 690; y += 42) {
        ctx.beginPath();
        ctx.arc(x, y, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
  });
}

export type NodeIcon = "bolt" | "person" | "document" | "spark" | "tag" | "chat";

/** Simple white or dark symbol for the top of a workflow node. */
export function iconTexture(icon: NodeIcon, color: string) {
  return canvasTexture(192, 192, (ctx) => {
    ctx.fillStyle = ctx.strokeStyle = color;
    ctx.lineWidth = 15;
    ctx.lineJoin = ctx.lineCap = "round";
    ctx.beginPath();
    if (icon === "bolt") {
      ctx.moveTo(108, 26);
      ctx.lineTo(50, 108);
      ctx.lineTo(92, 108);
      ctx.lineTo(82, 166);
      ctx.lineTo(142, 82);
      ctx.lineTo(100, 82);
      ctx.closePath();
      ctx.fill();
    } else if (icon === "person") {
      ctx.arc(96, 66, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.roundRect(42, 110, 108, 50, [44, 44, 14, 14]);
      ctx.fill();
    } else if (icon === "document") {
      ctx.roundRect(50, 30, 92, 132, 14);
      ctx.stroke();
      ctx.beginPath();
      for (const y of [74, 100, 126]) {
        ctx.moveTo(74, y);
        ctx.lineTo(118, y);
      }
      ctx.stroke();
    } else if (icon === "spark") {
      ctx.moveTo(96, 22);
      ctx.quadraticCurveTo(104, 88, 170, 96);
      ctx.quadraticCurveTo(104, 104, 96, 170);
      ctx.quadraticCurveTo(88, 104, 22, 96);
      ctx.quadraticCurveTo(88, 88, 96, 22);
      ctx.fill();
    } else if (icon === "tag") {
      ctx.moveTo(36, 44);
      ctx.lineTo(96, 44);
      ctx.lineTo(158, 106);
      ctx.lineTo(104, 160);
      ctx.lineTo(36, 96);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(72, 78, 11, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.roundRect(28, 42, 136, 88, 28);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(66, 134);
      ctx.lineTo(62, 162);
      ctx.lineTo(96, 134);
      ctx.fill();
    }
  });
}

/** Plain lettering for a plate. */
export function wordTexture(word: string, font: string, color = "#ffffff") {
  return canvasTexture(640, 128, (ctx) => {
    ctx.textAlign = "center";
    write(ctx, word, 320, 68, 92, color, font, 650);
  });
}

/** Run log on the control layer. */
export function logTexture(font: string) {
  return canvasTexture(760, 740, (ctx) => {
    box(ctx, 0, 0, 760, 740, 0, "#0b0f1a");
    write(ctx, "Workflow runs", 52, 74, 46, "#f4f5f8", font, 650);
    const rows: Array<[string, string, string]> = [
      ["Tag new customer", "Done", "#53e0a0"],
      ["Sync to Salesforce", "Done", "#53e0a0"],
      ["SKU lookup", "Done", "#53e0a0"],
      ["Sync to SAP", "Review", "#ffc02e"],
      ["Chatbot reply", "Done", "#53e0a0"],
    ];
    rows.forEach(([name, state, color], i) => {
      const y = 140 + i * 112;
      box(ctx, 40, y, 680, 92, 22, "#171d2e");
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(86, y + 46, 13, 0, Math.PI * 2);
      ctx.fill();
      write(ctx, name, 120, y + 47, 36, "#dfe5f3", font);
      ctx.textAlign = "right";
      write(ctx, state, 690, y + 47, 34, color, font, 600);
      ctx.textAlign = "left";
    });
  });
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
    ctx.lineCap = ctx.lineJoin = "round";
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
    const sheen = ctx.createLinearGradient(0, 0, 860, 540);
    sheen.addColorStop(0, "#ff7a2a");
    sheen.addColorStop(0.55, "#f23a1d");
    sheen.addColorStop(1, "#a5122e");
    box(ctx, 0, 0, 860, 540, 0, sheen);
    ctx.globalAlpha = 0.16;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 34;
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.arc(820, 40, 150 + i * 105, 0, Math.PI * 2);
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
