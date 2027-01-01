/**
 * Moves the six layer pictures as the page scrolls.
 *
 * This function is also printed into the page as a script, so it runs before
 * the first paint and nothing jumps when React starts. For that to work it
 * can't use anything from outside its own body.
 *
 * Where the browser can, the scroll position drives the animation directly on
 * the graphics card and no script runs while scrolling.
 */
export function setupStory(): (() => void) | undefined {
  type Running = HTMLElement & { stopStory?: () => void };
  type Spot = { x: number; y: number; scale: number };
  const root = document.querySelector<Running>("[data-story]");
  if (!root) return;
  if (root.stopStory) return root.stopStory;

  const all = <T extends Element>(selector: string) =>
    Array.from(root.querySelectorAll<T & HTMLElement>(selector));
  const one = (selector: string) => root.querySelector<HTMLElement>(selector)!;
  const stage = one(".stage");
  const opening = one(".story-hero");
  const copy = one("[data-hero-copy]");
  const panel = one(".story-panel");
  const labels = one(".stage-labels");
  // Top layer first, though the page lists them the other way round.
  const plates = all(".plate").reverse();
  const pictures = all<HTMLImageElement>(".plate img");
  const items = all(".story-panel > li");
  const zones = all("[data-zone]");
  const last = plates.length - 1;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /** The pictures, as shares of their own width. The render script sets these. */
  const RATIO = 1280 / 2350;
  const PLATE = 0.924;
  const CENTRE = { x: 0.468, y: 0.5555 * RATIO };
  const CORNER = { x: 0.95, y: 0.518 * RATIO };

  let animations: Animation[] = [];
  let linked = false;
  let opens = 1;
  let step = 1;
  let length = 1;

  function measure() {
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    if (!width || !height) return;
    opens = opening.offsetHeight;
    step = zones[1].offsetHeight;
    length = root!.offsetHeight - height;

    const right = copy.offsetLeft + copy.offsetWidth;
    const bottom = copy.offsetTop + copy.offsetHeight;
    const wide = width >= 1100;

    // One layer open: how wide it is, and its centre.
    let open: number, openX: number, openY: number;
    // The whole stack beside or under the opening text.
    let whole: number, wholeX: number, wholeY: number;
    if (wide) {
      const clear = panel.offsetLeft + panel.offsetWidth + 20;
      const beside = width - clear;
      open = Math.min(0.84 * height, 0.9 * beside, 860);
      openX = clear + beside * 0.485;
      openY = height * 0.46;
      const from = right + 36;
      const space = width - 262 - from;
      whole = Math.min(space * 0.94, (height - 170) / 1.68);
      wholeX = from + space * 0.48;
      wholeY = height / 2 + 30;
    } else {
      const textWidth = panel.offsetWidth;
      if (textWidth < width * 0.62) {
        const free = width - textWidth - panel.offsetLeft;
        open = Math.min(free * 0.84, height * 0.9);
        openX = width - free / 2 - 6;
        openY = height * 0.5;
      } else {
        const free = panel.offsetTop - 72;
        open = Math.min(0.87 * width, free / 0.78);
        openX = width * 0.49;
        openY = 72 + free * 0.42;
      }
      const columns = width - right - 32;
      const rows = Math.max(150, height - bottom - 28);
      if (columns * 0.94 > Math.min(0.8 * width, rows / 1.68)) {
        whole = Math.min(columns * 0.94, (height - 120) / 1.68);
        wholeX = right + 14 + columns / 2;
        wholeY = height / 2 + 24;
      } else {
        whole = Math.min(0.8 * width, rows / 1.68);
        wholeX = width * 0.49;
        wholeY = bottom + 18 + rows / 2;
      }
    }

    const size = open / PLATE;
    stage.style.setProperty("--plate", `${size}px`);
    const spot = (index: number, state: number): Spot => {
      const scale = state < 0 ? whole / open : 1;
      const x = state < 0 ? wholeX : openX;
      const y =
        state < 0
          ? wholeY + (index - last / 2) * 0.225 * whole
          : index < state
            ? -0.42 * open
            : openY + (index - state) * 0.2 * open;
      return { x: x - CENTRE.x * size * scale, y: y - CENTRE.y * size * scale, scale };
    };
    const transform = ({ x, y, scale }: Spot) => `translate(${x}px, ${y}px) scale(${scale})`;

    // Labels sit at the back right corner of each layer.
    labels.hidden = !wide;
    const picture = whole / PLATE;
    Array.from(labels.children).forEach((label, index) => {
      const at = spot(index, -1);
      (label as HTMLElement).style.transform =
        `translate(${at.x + CORNER.x * picture}px, ${at.y + CORNER.y * picture}px) translateY(-50%)`;
    });

    // Each state holds for a moment, then eases into the next.
    const position = (state: number) => (state < 0 ? 0 : (opens + state * step) / length);
    const keyframes = plates.map((_, index) => {
      const frames: Keyframe[] = [];
      for (let state = -1; state <= last; state++) {
        const here = position(state);
        const before = state < 0 ? 0 : (here - position(state - 1)) * 0.14;
        const after = state < last ? (position(state + 1) - here) * (state < 0 ? 0.04 : 0.14) : 0;
        const frame = { transform: transform(spot(index, state)), easing: "cubic-bezier(0.45, 0, 0.45, 1)" };
        frames.push({ ...frame, offset: Math.max(0, here - before) });
        frames.push({ ...frame, offset: Math.min(1, here + after) });
      }
      frames.push({ transform: transform(spot(index, last)), offset: 1 });
      return frames;
    });
    const fade = (0.14 * opens) / length;
    const labelFrames: Keyframe[] = [
      { opacity: 1, transform: "none", offset: 0 },
      { opacity: 0, transform: `translateY(${0.14 * opens}px)`, offset: fade },
      { opacity: 0, transform: `translateY(${0.14 * opens}px)`, offset: 1 },
    ];

    animations.forEach((animation) => animation.cancel());
    animations = [];
    const View = (window as unknown as { ViewTimeline?: new (options: object) => AnimationTimeline }).ViewTimeline;
    linked = Boolean(View) && !calm;
    const timing = linked
      ? { timeline: new View!({ subject: root, axis: "block", inset: "0px" }), rangeStart: "contain 0%", rangeEnd: "contain 100%", fill: "both" }
      : { duration: 1000, fill: "both" };
    const play = (element: Element, frames: Keyframe[]) => {
      const animation = element.animate(frames, timing as KeyframeAnimationOptions);
      if (!linked) animation.pause();
      animations.push(animation);
    };
    plates.forEach((plate, index) => play(plate, keyframes[index]));
    play(labels, labelFrames);
    if (!linked) follow();
  }

  /** Only for browsers that can't link an animation to scrolling. */
  function follow() {
    if (linked) return;
    const scrolled = -root!.getBoundingClientRect().top;
    let share = scrolled / length;
    if (calm) {
      const state = scrolled < opens / 2 ? -1 : Math.round((scrolled - opens) / step);
      share = state < 0 ? 0 : (opens + Math.min(last, Math.max(0, state)) * step) / length;
    }
    const time = Math.min(1, Math.max(0, share)) * 1000;
    animations.forEach((animation) => (animation.currentTime = time));
  }

  // The zone at the top edge of the window decides which text shows.
  const reading = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const active = zones.indexOf(entry.target as HTMLElement);
        items.forEach((item, index) => {
          item.toggleAttribute("data-on", index === active);
          item.toggleAttribute("data-past", index < active);
        });
      }
    },
    { rootMargin: "0px 0px -100% 0px" },
  );
  zones.forEach((zone) => reading.observe(zone));

  const sizes = new ResizeObserver(measure);
  [stage, copy, panel].forEach((element) => sizes.observe(element));
  addEventListener("scroll", follow, { passive: true });
  measure();

  // Show the stack once, complete, instead of layer by layer.
  let stopped = false;
  Promise.all(pictures.map((picture) => picture.decode().catch(() => undefined))).then(() => {
    if (!stopped) root.setAttribute("data-ready", "");
  });

  root.stopStory = () => {
    stopped = true;
    delete root.stopStory;
    reading.disconnect();
    sizes.disconnect();
    removeEventListener("scroll", follow);
    animations.forEach((animation) => animation.cancel());
  };
  return root.stopStory;
}
