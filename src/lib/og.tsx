import { SITE } from "@/lib/site";
import { ImageResponse } from "next/og";
import fs from "node:fs";
import path from "node:path";

export const ogSize = { width: 1200, height: 630 };

const read = (file: string) => fs.readFileSync(path.join(process.cwd(), file));

/** Share image: the page title beside the exploded store. */
export function ogImage({ title, footer }: { title: string; footer: string }) {
  const diagram = `data:image/png;base64,${read("src/assets/store.png").toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#ffb91d",
          color: "#17163f",
          fontFamily: "Anek Latin",
          fontWeight: 500,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 720,
            padding: "64px 0 56px 64px",
          }}
        >
          <div style={{ display: "flex", fontSize: 34, fontWeight: 700 }}>
            {SITE.name}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: title.length > 48 ? 66 : 80,
              fontWeight: 700,
              lineHeight: 0.98,
              letterSpacing: "-0.03em",
            }}
          >
            {title}
          </div>
          <div style={{ display: "flex", fontSize: 28 }}>{footer}</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={diagram} alt="" width={431} height={600} style={{ marginLeft: 24, marginTop: 15 }} />
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Anek Latin", data: read("src/fonts/anek-latin-500.ttf"), weight: 500 },
        { name: "Anek Latin", data: read("src/fonts/anek-latin-700.ttf"), weight: 700 },
      ],
    },
  );
}

/** The SJ monogram in a callout circle. */
export function iconImage(size: number, padding = 0) {
  const ring = size - padding * 2;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: padding ? "#ffb91d" : "transparent",
        }}
      >
        <div
          style={{
            width: ring,
            height: ring,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: ring,
            background: "#ffb91d",
            border: `${Math.round(ring / 14)}px solid #17163f`,
            color: "#17163f",
            fontFamily: "Anek Latin",
            fontWeight: 700,
            fontSize: ring * 0.52,
            letterSpacing: "-0.03em",
            paddingTop: ring * 0.05,
          }}
        >
          SJ
        </div>
      </div>
    ),
    {
      width: size,
      height: size,
      fonts: [
        { name: "Anek Latin", data: read("src/fonts/anek-latin-700.ttf"), weight: 700 },
      ],
    },
  );
}
