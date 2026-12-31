"use client";

import { Pause, Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * A silent screen recording that plays while it's on screen. The still frame
 * is what loads first, and all that loads for people who prefer less motion.
 */
export function Recording({
  slug,
  alt,
  width,
  height,
}: {
  slug: string;
  alt: string;
  width: number;
  height: number;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = video.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) stopped.current = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !stopped.current) element.play().catch(() => undefined);
        else element.pause();
      },
      { threshold: 0.4 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="recording">
      <Image
        src={`/projects/${slug}.webp`}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 1000px) 780px, 100vw"
      />
      <video
        ref={video}
        src={`/projects/${slug}.mp4`}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        data-playing={playing}
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        aria-label={playing ? "Pause the recording" : "Play the recording"}
        onClick={() => {
          stopped.current = playing;
          if (playing) video.current?.pause();
          else video.current?.play().catch(() => undefined);
        }}
      >
        {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
      </button>
    </div>
  );
}
