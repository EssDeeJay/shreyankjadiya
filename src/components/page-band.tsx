import type { ReactNode } from "react";

/** The coloured opening of every inner page. */
export function PageBand({
  title,
  lead,
  children,
  aside,
}: {
  title: string;
  lead?: string;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <div className="band overflow-hidden">
      <div
        className={
          aside
            ? "page grid items-center gap-x-10 gap-y-8 pb-14 pt-10 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:pb-20 lg:pt-14"
            : "page pb-14 pt-10 lg:pb-20 lg:pt-14"
        }
      >
        <div>
          <h1 className="max-w-[20ch] text-h1">{title}</h1>
          {lead && <p className="mt-6 max-w-[38rem] text-lead">{lead}</p>}
          {children}
        </div>
        {aside}
      </div>
    </div>
  );
}
