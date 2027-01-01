import { SITE } from "@/lib/site";
import { ImageResponse } from "next/og";
import fs from "node:fs";
import path from "node:path";

export const ogSize = { width: 1200, height: 630 };

const read = (file: string) => fs.readFileSync(path.join(process.cwd(), file));

/** Share image: the page title beside the six-layer store. */
export function ogImage({
  title,
  footer,
  highlight,
}: {
  title: string;
  footer: string;
  /** One word of the title to mark. */
  highlight?: string;
}) {
  const stack = `data:image/png;base64,${read("src/assets/stack.png").toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background:
            "radial-gradient(circle at 70% 45%, #1a3a94 0%, rgba(10,11,15,0) 45%), radial-gradient(circle at 100% 85%, #7d3415 0%, rgba(10,11,15,0) 40%), #0a0b0f",
          color: "#f4f5f8",
          fontFamily: "Mona Sans",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 690,
            padding: "64px 0 60px 68px",
          }}
        >
          <div style={{ display: "flex", fontSize: 30, fontWeight: 700 }}>{SITE.name}</div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: title.length > 44 ? 58 : 72,
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: "-0.04em",
            }}
          >
            {highlight
              ? title.split(" ").map((word) => {
                  const marked = word.startsWith(highlight);
                  return (
                    <div key={word} style={{ display: "flex", marginRight: "0.24em" }}>
                      <div
                        style={
                          marked
                            ? { display: "flex", padding: "0 0.14em 0.06em", borderRadius: 12, background: "#ff5a1f", color: "#0a0b0f" }
                            : { display: "flex" }
                        }
                      >
                        {marked ? highlight : word}
                      </div>
                      {marked && word.slice(highlight.length)}
                    </div>
                  );
                })
              : title}
          </div>
          <div style={{ display: "flex", fontSize: 27, color: "#a9afbe" }}>{footer}</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={stack} alt="" width={510} height={574} style={{ marginTop: 28 }} />
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Mona Sans", data: read("src/fonts/mona-sans-regular.ttf"), weight: 400 },
        { name: "Mona Sans", data: read("src/fonts/mona-sans-bold.ttf"), weight: 700 },
      ],
    },
  );
}

/** Three stacked layers. A picture for the browser tab, not a logo. */
export function iconImage(size: number) {
  const plate = (y: number, top: string, left: string, right: string) =>
    `<path d="M4 ${y}L32 ${y + 12}L32 ${y + 18}L4 ${y + 6}Z" fill="${left}"/><path d="M60 ${y}L32 ${y + 12}L32 ${y + 18}L60 ${y + 6}Z" fill="${right}"/><path d="M32 ${y - 12}L60 ${y}L32 ${y + 12}L4 ${y}Z" fill="${top}"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${plate(44, "#ff6a2b", "#c43f0c", "#9c2f06")}${plate(31, "#3f7bff", "#1f51c4", "#163c96")}${plate(17, "#f4f5f8", "#b9bfcd", "#949bab")}</svg>`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0a0b0f", borderRadius: size * 0.22 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/svg+xml;utf8,${encodeURIComponent(svg)}`} alt="" width={size * 0.74} height={size * 0.74} />
      </div>
    ),
    { width: size, height: size },
  );
}
