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

/**
 * The six-layer store and the text that scrolls over it. The text is ordinary
 * server-rendered HTML. This adds the 3D object behind it, opens the layer
 * that's being read, and keeps the labels attached to the object.
 */
export function StackStory({
  layers,
  hero,
  children,
}: {
  layers: readonly Layer[];
  hero: ReactNode;
  children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const lines = useRef<SVGSVGElement>(null);
  const labels = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const rootElement = root.current!;
    const canvasElement = canvas.current!;
    const labelList = labels.current!;
    const lineLayer = lines.current!;
    const stage = canvasElement.parentElement!;
    const still = stage.querySelector("img")!;
    const labelItems = [...labelList.children] as HTMLElement[];
    const paths = [...lineLayer.querySelectorAll("path")];
    const dots = [...lineLayer.querySelectorAll("circle")];
    const buttons = rootElement.querySelector<HTMLElement>("[data-hero-end]")!;
    const intro = buttons.previousElementSibling!;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

    let scene: StackScene | undefined;
    let cancelled = false;
    let step = -1;
    let labelled = false;

    /** Where the object goes: shift from the centre, and size, for this step. */
    function position(): [x: number, y: number, zoom: number] {
      const width = stage.clientWidth;
      const height = stage.clientHeight;
      const wide = width >= 1100;
      const fit = Math.min(1, ((wide ? 0.5 : 0.78) * width) / (0.63 * height));
      labelled = wide;
      if (step >= 0) return wide ? [0.19, 0, fit] : [0, -0.16, fit];

      const right = intro.getBoundingClientRect().right + 12;
      if (wide) {
        // Between the opening text and the labels.
        const space = width - 280 - right;
        return [(right + space / 2) / width - 0.5, 0, Math.min(1, space / (0.6 * height))];
      }
      // Beside the opening text or under it, whichever lets it be bigger.
      const columns = width - 20 - right;
      const beside = Math.min(1, columns / (0.62 * height));
      const top = buttons.offsetTop + buttons.offsetHeight + 16;
      const rows = Math.max(240, height - top - 16);
      const below = Math.min(fit, rows / (0.88 * height));
      return beside > below
        ? [(right + columns / 2) / width - 0.5, 0, beside]
        : [0, (top + rows / 2) / height - 0.5, below];
    }

    /** The still image and the 3D object share one position, so swapping is invisible. */
    function place() {
      const [x, y, zoom] = position();
      still.style.left = `${(x + 0.5) * 100}%`;
      still.style.top = `${(y + 0.5) * 100}%`;
      still.style.width = still.style.height = `${zoom * stage.clientHeight}px`;
      scene?.place(x, y, zoom);
    }

    function showStill() {
      scene?.dispose();
      scene = undefined;
      still.src = "/stack-open.webp";
      delete rootElement.dataset.ready;
      labelList.style.visibility = "hidden";
      lineLayer.style.opacity = "0";
    }

    async function start() {
      if (!hasGraphicsCard()) return showStill();
      const [{ createStackScene }, THREE] = await Promise.all([
        import("./scene"),
        import("three"),
      ]);
      const screen = await new THREE.TextureLoader().loadAsync(
        "/projects/greenworks-canada.webp",
      );
      if (cancelled) return;
      screen.colorSpace = THREE.SRGBColorSpace;
      screen.anisotropy = 8;

      scene = createStackScene({
        canvas: canvasElement,
        screenTexture: screen,
        still: calm,
        onTooSlow: showStill,
        onFrame(anchors, opened) {
          const show = labelled && step < 0 ? Math.max(0, opened * 4 - 3) : 0;
          labelList.style.opacity = lineLayer.style.opacity = String(show);
          labelList.style.visibility = show ? "visible" : "hidden";
          if (!show) return;
          const column = Math.max(...anchors.map((anchor) => anchor.x)) + 54;
          anchors.forEach(({ x, y }, i) => {
            paths[i].setAttribute("d", `M${x + 6} ${y}H${column - 12}`);
            dots[i].setAttribute("cx", String(x + 4));
            dots[i].setAttribute("cy", String(y));
            labelItems[i].style.transform = `translate(${column}px, ${y}px) translateY(-50%)`;
          });
        },
      });
      place();
      scene.focus(step);
      rootElement.dataset.ready = "true";
      if (!calm) setTimeout(() => scene?.assemble(false), 350);
    }

    const sizes = new ResizeObserver(() => {
      scene?.resize();
      place();
    });
    sizes.observe(stage);

    const onScreen = new IntersectionObserver(([entry]) =>
      scene?.setVisible(entry.isIntersecting),
    );
    onScreen.observe(rootElement);

    // Whatever crosses the middle of the window is being read.
    const reading = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          step = Number((entry.target as HTMLElement).dataset.step);
          stage.toggleAttribute("data-reading", step >= 0);
          scene?.focus(step);
          place();
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    rootElement
      .querySelectorAll("[data-step]")
      .forEach((element) => reading.observe(element));

    const onPointer = (event: PointerEvent) => {
      if (event.pointerType === "mouse")
        scene?.pointer(
          (event.clientX / innerWidth) * 2 - 1,
          (event.clientY / innerHeight) * 2 - 1,
        );
    };
    if (!calm) addEventListener("pointermove", onPointer, { passive: true });

    place();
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
      reading.disconnect();
      removeEventListener("pointermove", onPointer);
      scene?.dispose();
    };
  }, []);

  return (
    <div ref={root} className="story">
      <div className="stage-track" aria-hidden="true">
        <div className="stage">
          <div className="stage-glow" />
          <noscript>
            <style>{".stage-still{opacity:1!important}"}</style>
          </noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="stage-still" src="/stack.webp" alt="" width={1000} height={1000} />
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

      <div data-step={-1} className="story-hero">
        {hero}
        <ul ref={labels} className="stage-labels">
          {layers.map((layer, i) => (
            <li key={layer.name}>
              <a href={`#layer-${i + 1}`}>{layer.name}</a>
            </li>
          ))}
        </ul>
      </div>
      {children}
    </div>
  );
}
