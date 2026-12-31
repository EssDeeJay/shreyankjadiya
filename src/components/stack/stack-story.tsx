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
    const stageElement = canvasElement.parentElement!;
    const labelItems = [...labels.current!.children] as HTMLElement[];
    const lineItems = [...lines.current!.querySelectorAll("path")];
    const dots = [...lines.current!.querySelectorAll("circle")];
    const still3d = stageElement.querySelector("img")!;
    const heroText = rootElement.querySelector<HTMLElement>("[data-hero-end]")!;
    const intro = heroText.previousElementSibling!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: Array<() => void> = [];
    let scene: StackScene | undefined;
    let cancelled = false;
    let step = -1;
    let labelled = false;

    /** Leave room for the labels on wide screens, and stack on narrow ones. */
    function place() {
      const width = canvasElement.clientWidth;
      const height = canvasElement.clientHeight;
      const wide = width >= 1100;
      const fit = Math.min(1, ((wide ? 0.5 : 0.78) * width) / (0.63 * height));
      labelled = wide;
      if (wide && step < 0) {
        // Sit between the opening text and the labels.
        const text = intro.getBoundingClientRect().right + 12;
        const space = width - 280 - text;
        const zoom = Math.min(1, space / (0.6 * height));
        scene?.place((text + space / 2) / width - 0.5, 0, zoom);
      } else if (wide) {
        scene?.place(0.19, 0, fit);
      } else if (step < 0) {
        // Use whatever space is left under the opening text,
        // or beside it, whichever lets the object be bigger.
        const below = heroText.offsetTop + heroText.offsetHeight + 16;
        const rows = Math.max(240, height - below - 16);
        const belowZoom = Math.min(fit, rows / (0.88 * height));
        const right = intro.getBoundingClientRect().right + 12;
        const columns = width - 20 - right;
        const besideZoom = Math.min(1, columns / (0.62 * height));
        if (besideZoom > belowZoom)
          scene?.place((right + columns / 2) / width - 0.5, 0, besideZoom);
        else scene?.place(0, (below + rows / 2) / height - 0.5, belowZoom);
      } else {
        scene?.place(0, -0.16, fit);
      }
    }

    function showStill() {
      still3d.src = "/stack-open.webp";
      delete rootElement.dataset.ready;
      labels.current!.style.visibility = "hidden";
      lines.current!.style.opacity = "0";
      labelled = false;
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
        still,
        onTooSlow() {
          scene?.dispose();
          scene = undefined;
          showStill();
        },
        onFrame(anchors, opened) {
          const show = labelled && step < 0 ? Math.max(0, opened * 4 - 3) : 0;
          labels.current!.style.opacity = lines.current!.style.opacity = String(show);
          labels.current!.style.visibility = show ? "visible" : "hidden";
          if (!show) return;
          const column = Math.max(...anchors.map((anchor) => anchor.x)) + 54;
          anchors.forEach(({ x, y }, i) => {
            lineItems[i].setAttribute("d", `M${x + 6} ${y}H${column - 12}`);
            dots[i].setAttribute("cx", String(x + 4));
            dots[i].setAttribute("cy", String(y));
            labelItems[i].style.transform = `translate(${column}px, ${y}px) translateY(-50%)`;
          });
        },
      });
      place();
      rootElement.dataset.ready = "true";
      if (!still) setTimeout(() => scene?.assemble(false), 450);

      const sizes = new ResizeObserver(() => {
        scene?.resize();
        place();
      });
      sizes.observe(canvasElement);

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
            stageElement.toggleAttribute("data-reading", step >= 0);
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
      if (!still) addEventListener("pointermove", onPointer, { passive: true });

      cleanups.push(
        () => sizes.disconnect(),
        () => onScreen.disconnect(),
        () => reading.disconnect(),
        () => removeEventListener("pointermove", onPointer),
      );
    }

    // Text and images first. If WebGL isn't available, the still image stays.
    const idle = window.requestIdleCallback ?? ((run: () => void) => setTimeout(run, 200));
    idle(() => {
      if (!cancelled) start().catch(() => undefined);
    });

    return () => {
      cancelled = true;
      cleanups.forEach((cleanup) => cleanup());
      scene?.dispose();
    };
  }, []);

  return (
    <div ref={root} className="story">
      <div className="stage-track" aria-hidden="true">
        <div className="stage">
          <div className="stage-glow" />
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
