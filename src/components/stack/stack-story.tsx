import type { Layer } from "@/data/profile";
import type { CSSProperties, ReactNode } from "react";
import { setupStory } from "./setup";
import { StoryRuntime } from "./story-runtime";

const script = `(${setupStory.toString()})()`;

/**
 * The opening text, the six-layer object, and the text for each layer.
 *
 * The object is six pictures, drawn once by tools/layers. Scrolling slides
 * them apart. The text for each layer is pinned, so it never travels across
 * the object. On phones it sits in a see-through panel under it.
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
  return (
    <div data-story className="story" suppressHydrationWarning>
      <div className="stage-track" aria-hidden="true">
        <div className="stage" suppressHydrationWarning>
          <div className="stage-glow" />
          {/* The top layer comes last, so it's drawn over the others. */}
          {layers
            .map((layer, i) => (
              <div key={layer.name} className="plate" style={{ "--i": i } as CSSProperties}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/layers/${i + 1}-1280.webp`}
                  srcSet={`/layers/${i + 1}-720.webp 720w, /layers/${i + 1}-1280.webp 1280w`}
                  sizes="(min-width: 1100px) 52vw, 60vw"
                  width={1280}
                  height={697}
                  alt=""
                  decoding="async"
                  fetchPriority="high"
                />
              </div>
            ))
            .reverse()}
        </div>
      </div>
      {/* Without JavaScript the layers are an ordinary list. */}
      <noscript>
        <style>
          {
            ".stage-track,.stage-labels{display:none}.story-layers,.story-pin{height:auto!important;position:static!important}.story-panel{display:block!important}.story-panel>li{opacity:1!important;transform:none!important;padding-block:1.5rem}"
          }
        </style>
      </noscript>

      <div className="story-hero">
        {hero}
        <ul className="stage-labels" suppressHydrationWarning>
          {layers.map((layer, i) => (
            <li key={layer.name} suppressHydrationWarning>
              <a href={`#layer-${i + 1}`}>{layer.name}</a>
            </li>
          ))}
        </ul>
      </div>

      <section aria-labelledby="layers" className="story-layers">
        <h2 id="layers" className="sr-only">
          {heading}
        </h2>
        {layers.map((layer, i) => (
          <div key={layer.name} data-zone className="story-zone" style={{ "--i": i } as CSSProperties}>
            <span id={`layer-${i + 1}`} />
          </div>
        ))}
        <div className="story-pin">
          <ol className="story-panel">
            {layers.map((layer, i) => (
              <li key={layer.name} data-on={i === 0 ? "" : undefined} suppressHydrationWarning>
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

      <script dangerouslySetInnerHTML={{ __html: script }} />
      <StoryRuntime />
    </div>
  );
}
