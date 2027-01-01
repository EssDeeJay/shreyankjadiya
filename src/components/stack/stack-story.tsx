"use client";

import type { Layer } from "@/data/profile";
import type { StackScene } from "./scene";
import { useEffect, useRef, type ReactNode } from "react";

/** Without one, the browser draws 3D on the processor and the page crawls. */
function hasGraphicsCard() {
  const context = document
    .createElement("canvas")
    .getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  if (!context) return false;
  const info = context.getExtension("WEBGL_debug_renderer_info");
  const name = String(
    context.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : context.RENDERER),
  );
  context.getExtension("WEBGL_lose_context")?.loseContext();
  return !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(name);
}

type Place = { x: number; y: number; zoom: number };

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);

/**
 * The opening text, the six-layer object, and the text for each layer.
 *
 * The object and the layer text are both pinned while the page scrolls, so the
 * text never travels across the object. On phones it sits in a see-through
 * panel under it. Scroll position drives everything: one number, `progress`,
 * runs from -1 at the top of the page to 5 at the last layer.
 */
export function StackStory({
  layers,
  heading,
  hero,
}: {
  layers: readonly Layer[];
  heading: string;
  hero: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const still = useRef<HTMLImageElement>(null);
  const lines = useRef<SVGSVGElement>(null);
  const opening = useRef<HTMLDivElement>(null);
  const labels = useRef<HTMLUListElement>(null);
  const track = useRef<HTMLElement>(null);
  const panel = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const rootElement = root.current!;
    const canvasElement = canvas.current!;
    const stillImage = still.current!;
    const lineLayer = lines.current!;
    const openingElement = opening.current!;
    const labelList = labels.current!;
    const trackElement = track.current!;
    const panelElement = panel.current!;
    const stage = canvasElement.parentElement!;
    const copy = openingElement.querySelector<HTMLElement>("[data-hero-copy]")!;
    const items = [...panelElement.children] as HTMLElement[];
    const stops = [...trackElement.querySelectorAll<HTMLElement>("[data-stop]")];
    const labelItems = [...labelList.children] as HTMLElement[];
    const paths = [...lineLayer.querySelectorAll("path")];
    const dots = [...lineLayer.querySelectorAll("circle")];
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touch = matchMedia("(pointer: coarse)").matches;

    let scene: StackScene | undefined;
    let cancelled = false;
    let progress = -1;
    let scrolled = 0;
    let active = 0;
    let wide = true;
    let openingHeight = 1;
    let stepHeight = 1;
    let atTop: Place = { x: 0, y: 0, zoom: 1 };
    let atLayer: Place = { x: 0, y: 0, zoom: 1 };

    /** Work out where the object fits, beside or between the text. */
    function measure() {
      const width = stage.clientWidth;
      const height = stage.clientHeight;
      if (!width || !height) return;
      wide = width >= 1100;
      openingHeight = openingElement.offsetHeight;
      stepHeight = stops[1].offsetTop - stops[0].offsetTop;
      const centre = (x: number, y: number, zoom: number): Place => ({
        x: x / width - 0.5,
        y: y / height - 0.5,
        zoom,
      });

      const right = copy.offsetLeft + copy.offsetWidth + (width >= 1100 ? 32 : 12);
      const bottom = copy.offsetTop + copy.offsetHeight + 12;
      if (wide) {
        // Between the opening text and the labels.
        const space = width - 280 - right;
        atTop = centre(right + space / 2, height / 2, Math.min(1, space / (0.6 * height)));
        atLayer = { x: 0.19, y: 0, zoom: Math.min(1, (0.5 * width) / (0.63 * height)) };
        return;
      }
      // Beside the opening text or under it, whichever lets it be bigger.
      const columns = width - 20 - right;
      const beside = Math.min(1, columns / (0.62 * height));
      const rows = Math.max(160, height - bottom - 12);
      const below = Math.min(1, (0.8 * width) / (0.63 * height), rows / (0.9 * height));
      atTop =
        beside > below
          ? centre(right + columns / 2, height / 2, beside)
          : centre(width / 2, bottom + rows / 2, below);
      // In the space the panel leaves free.
      const text = panelElement.offsetWidth;
      const top = panelElement.offsetTop;
      if (text < width * 0.62) {
        const free = width - text - panelElement.offsetLeft;
        atLayer = centre(width - free / 2, height * 0.55, Math.min(1, free / (0.95 * height)));
      } else {
        const free = top - 64;
        const zoom = Math.min(1, (0.71 * width) / (0.63 * height), free / (0.62 * height));
        // A focused layer sits a little above its own centre.
        atLayer = centre(width / 2, 64 + free * 0.47, zoom);
      }
    }

    /** Follow the scroll position. Runs once per scroll event. */
    function follow() {
      const offset = -trackElement.getBoundingClientRect().top;
      scrolled = offset + openingHeight;
      progress =
        offset < 0
          ? Math.max(-1, offset / openingHeight)
          : Math.min(layers.length - 1, offset / stepHeight);
      if (calm) progress = Math.round(progress);

      const next = clamp(Math.round(progress), 0, layers.length - 1);
      if (next !== active) {
        active = next;
        items.forEach((item, i) => {
          item.toggleAttribute("data-on", i === active);
          item.toggleAttribute("data-past", i < active);
        });
      }

      const t = ease(clamp(progress + 1));
      const place = {
        x: mix(atTop.x, atLayer.x, t),
        y: mix(atTop.y, atLayer.y, t),
        zoom: mix(atTop.zoom, atLayer.zoom, t),
      };
      if (scene) return scene.view({ progress, ...place });
      const size = stage.clientHeight;
      stillImage.style.transform = `translate(${(place.x + 0.5) * stage.clientWidth}px, ${(place.y + 0.5) * size}px) translate(-50%, -50%) scale(${place.zoom})`;
    }

    function showStill() {
      scene?.dispose();
      scene = undefined;
      stillImage.src = "/stack-open.webp";
      delete rootElement.dataset.ready;
      labelList.style.visibility = "hidden";
      lineLayer.style.opacity = "0";
      follow();
    }

    async function start() {
      if (!hasGraphicsCard()) return showStill();
      const font = getComputedStyle(document.body).fontFamily;
      const [{ createStackScene }, THREE] = await Promise.all([
        import("./scene"),
        import("three"),
        // The stand-in font isn't a file, so loading it always "fails". Ignore that.
        document.fonts.load(`600 40px ${font}`).catch(() => undefined),
      ]);
      const store = await new THREE.TextureLoader().loadAsync("/store.webp");
      if (cancelled) return;
      store.colorSpace = THREE.SRGBColorSpace;
      store.anisotropy = 8;

      const created = await createStackScene({
        canvas: canvasElement,
        store,
        font,
        still: calm,
        touch,
        onTooSlow: showStill,
        onFrame(anchors, opened) {
          const show = wide
            ? clamp(opened * 4 - 3) * clamp((-progress - 0.72) * 5)
            : 0;
          labelList.style.opacity = lineLayer.style.opacity = String(show);
          labelList.style.visibility = show ? "visible" : "hidden";
          if (!show) return;
          const column = Math.max(...anchors.map((anchor) => anchor.x)) + 54;
          anchors.forEach(({ x, y }, i) => {
            paths[i].setAttribute("d", `M${x + 6} ${y}H${column - 12}`);
            dots[i].setAttribute("cx", String(x + 4));
            dots[i].setAttribute("cy", String(y));
            labelItems[i].style.transform = `translate(${column}px, ${y + scrolled}px) translateY(-50%)`;
          });
        },
      });
      if (cancelled) return created.dispose();
      scene = created;
      follow();
      // Wait for the first frame, so the swap from the picture can't be seen.
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          if (!scene) return;
          rootElement.dataset.ready = "true";
          if (!calm) setTimeout(() => scene?.open(true), 250);
        }),
      );
    }

    const sizes = new ResizeObserver(() => {
      measure();
      scene?.resize();
      follow();
    });
    sizes.observe(stage);
    sizes.observe(panelElement);
    sizes.observe(copy);

    const onScreen = new IntersectionObserver(([entry]) =>
      scene?.setVisible(entry.isIntersecting),
    );
    onScreen.observe(rootElement);

    const onPointer = (event: PointerEvent) => {
      if (event.pointerType === "mouse")
        scene?.pointer(
          (event.clientX / innerWidth) * 2 - 1,
          (event.clientY / innerHeight) * 2 - 1,
        );
    };
    if (!calm) addEventListener("pointermove", onPointer, { passive: true });
    addEventListener("scroll", follow, { passive: true });

    measure();
    follow();
    rootElement.dataset.placed = "true";

    // Text and images first, then the 3D.
    const idle = window.requestIdleCallback ?? ((run: () => void) => setTimeout(run, 200));
    idle(() => {
      if (!cancelled) start().catch(showStill);
    });

    return () => {
      cancelled = true;
      sizes.disconnect();
      onScreen.disconnect();
      removeEventListener("pointermove", onPointer);
      removeEventListener("scroll", follow);
      scene?.dispose();
    };
  }, [layers]);

  return (
    <div ref={root} className="story">
      <div className="stage-track" aria-hidden="true">
        <div className="stage">
          <div className="stage-glow" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img ref={still} className="stage-still" src="/stack.webp" alt="" width={1000} height={1000} />
          <canvas ref={canvas} />
          <svg ref={lines} className="stage-lines">
            {layers.map((layer) => (
              <g key={layer.name}>
                <path />
                <circle r="3.5" />
              </g>
            ))}
          </svg>
        </div>
      </div>
      {/* Without JavaScript the layers are an ordinary list. */}
      <noscript>
        <style>
          {
            ".stage-track{display:none}.story-layers,.story-pin{height:auto!important;position:static!important}.story-panel{display:block!important}.story-panel>li{opacity:1!important;transform:none!important;padding-block:1.5rem}"
          }
        </style>
      </noscript>

      <div ref={opening} className="story-hero">
        {hero}
        <ul ref={labels} className="stage-labels">
          {layers.map((layer, i) => (
            <li key={layer.name}>
              <a href={`#layer-${i + 1}`}>{layer.name}</a>
            </li>
          ))}
        </ul>
      </div>

      <section ref={track} aria-labelledby="layers" className="story-layers">
        <h2 id="layers" className="sr-only">
          {heading}
        </h2>
        {layers.map((layer, i) => (
          <span
            key={layer.name}
            id={`layer-${i + 1}`}
            data-stop
            className="story-stop"
            style={{ top: `calc(var(--step) * ${i})` }}
          />
        ))}
        <div className="story-pin">
          <ol ref={panel} className="story-panel">
            {layers.map((layer, i) => (
              <li key={layer.name} data-on={i === 0 ? "" : undefined}>
                <p className="story-count" aria-hidden="true">
                  {i + 1}
                  <span> of {layers.length}</span>
                </p>
                <h3 className="display-l">{layer.name}</h3>
                <p className="story-text">{layer.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
