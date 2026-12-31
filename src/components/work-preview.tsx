import { StoreDiagram } from "@/components/store-diagram";
import { WorkMedia } from "@/components/work-media";
import type { Work } from "@/data/work";

/** A project's screenshot, or the store with its parts lit when there isn't one. */
export function WorkPreview({
  work,
  sizes,
  controls,
}: {
  work: Work;
  sizes: string;
  controls?: boolean;
}) {
  const media = work.media[0];
  if (media) return <WorkMedia media={media} sizes={sizes} controls={controls} />;

  return (
    <div className="diagram overflow-hidden rounded-md bg-wash px-[18%] pt-[7%] [--gap:52px] [&_.callout]:hidden">
      <div className="-mb-[34%]">
        <StoreDiagram lit={work.parts} labels={false} />
      </div>
    </div>
  );
}
