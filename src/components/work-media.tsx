"use client";

import type { WorkMedia as Media } from "@/data/work";
import Image from "next/image";
import { useRef, useState } from "react";

/**
 * A screenshot that turns into its screen recording when someone presses play.
 * The recording isn't downloaded until then.
 */
export function WorkMedia({
  media,
  preload = false,
  sizes,
  controls = true,
}: {
  media: Media;
  preload?: boolean;
  sizes: string;
  controls?: boolean;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  // Never shown larger than the screenshot itself, so it stays sharp.
  return (
    <div style={{ maxWidth: media.width }}>
      <div className="shot">
        <Image
          src={media.image}
          alt={media.alt}
          width={media.width}
          height={media.height}
          sizes={sizes}
          preload={preload}
        />
        {media.video && playing && (
          <video
            ref={video}
            src={media.video}
            autoPlay
            loop
            muted
            playsInline
            aria-hidden="true"
          />
        )}
      </div>
      {media.video && controls && (
        <button
          type="button"
          className="ulink mt-2 min-h-[2.75rem] text-small"
          onClick={() => setPlaying((value) => !value)}
        >
          {playing ? "Stop the recording" : "Play the recording"}
        </button>
      )}
    </div>
  );
}
