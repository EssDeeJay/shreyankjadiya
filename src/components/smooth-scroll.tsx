"use client";

import { useEffect } from "react";

/**
 * Evens out mouse-wheel steps, which is where scrolling feels jerky. Touch
 * screens already scroll smoothly, so they keep the browser's own scrolling,
 * and so does anyone who asked for less motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (!matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let stop = () => {};
    let cancelled = false;

    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      const lenis = new Lenis({ lerp: 0.13, autoRaf: true });

      // Links to a section on this page glide there.
      const onClick = (event: MouseEvent) => {
        if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey) return;
        const link = (event.target as Element).closest?.<HTMLAnchorElement>("a[href*='#']");
        if (!link || link.origin !== location.origin || link.pathname !== location.pathname) return;
        const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
        if (!target) return;
        event.preventDefault();
        history.pushState(history.state, "", link.hash);
        const gap = parseFloat(getComputedStyle(target).scrollMarginTop) + 96;
        lenis.scrollTo(target.getBoundingClientRect().top + scrollY - gap, {
          duration: 1.1,
          onComplete: () => {
            if (!target.matches("a, button, input, [tabindex]")) target.tabIndex = -1;
            target.focus({ preventScroll: true });
          },
        });
      };
      document.addEventListener("click", onClick, { capture: true });
      stop = () => {
        document.removeEventListener("click", onClick, { capture: true });
        lenis.destroy();
      };
    });

    return () => {
      cancelled = true;
      stop();
    };
  }, []);

  return null;
}
