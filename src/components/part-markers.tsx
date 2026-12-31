import { getPart, type PartId } from "@/data/parts";

/** The numbered parts a project used, matching the diagram on the home page. */
export function PartMarkers({ parts }: { parts: readonly PartId[] }) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Parts of the store involved">
      {[...parts].sort().map((id) => (
        <li key={id} className="flex items-center gap-2 text-small font-semibold">
          <span className="marker" aria-hidden="true">
            {id}
          </span>
          {getPart(id).name}
        </li>
      ))}
    </ul>
  );
}
