"use client";

import { useRef, useState, type ReactNode } from "react";

/**
 * Adds behaviour to the server-rendered diagram and parts list: hovering or
 * focusing a part highlights it in both places, and one button takes the store
 * apart or puts it back together. Everything stays readable without it.
 */
export function StoreExplorer({
  intro,
  diagram,
  list,
}: {
  intro: ReactNode;
  diagram: ReactNode;
  list: ReactNode;
}) {
  const [active, setActive] = useState<string>();
  const [assembled, setAssembled] = useState(false);
  const [touched, setTouched] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  function partOf(target: EventTarget) {
    return (target as Element).closest<HTMLElement | SVGElement>("[data-part]")
      ?.dataset.part;
  }

  return (
    <div
      ref={root}
      data-explorer
      data-active={active}
      onPointerOver={(event) => setActive(partOf(event.target))}
      onPointerLeave={() => setActive(undefined)}
      onFocus={(event) => setActive(partOf(event.target))}
      onBlur={() => setActive(undefined)}
    >
      <div className="page grid items-center gap-x-8 gap-y-10 pb-14 pt-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.16fr)] lg:pb-20">
        <div>{intro}</div>
        <div>
          <div
            className="diagram diagram-hero"
            data-assembled={assembled}
            data-touched={touched || undefined}
          >
            {diagram}
          </div>
          <button
            type="button"
            className="ulink mt-4 min-h-[2.75rem] text-small md:ml-4"
            onClick={() => {
              setTouched(true);
              setAssembled((value) => !value);
            }}
          >
            {assembled ? "Take the store apart" : "Put the store together"}
          </button>
        </div>
      </div>
      {list}
    </div>
  );
}
