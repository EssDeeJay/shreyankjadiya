"use client";

import { useEffect } from "react";

/** Runs the workflow diagrams a few times when they come into view, then stops. */
export function PlayInView() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries)
          target.toggleAttribute("data-play", isIntersecting);
      },
      { threshold: 0.45 },
    );
    document.querySelectorAll(".flow").forEach((flow) => observer.observe(flow));
    return () => observer.disconnect();
  }, []);
  return null;
}
