import { FlowDiagram } from "@/components/flow-diagram";
import type { Project } from "@/data/projects";

export function ProjectVisual({ project, id = project.slug }: { project: Project; id?: string }) {
  return (
    <>
      {project.flow && <FlowDiagram flow={project.flow} id={id} />}
      {project.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          {...project.image}
          alt={project.image.alt}
          loading="lazy"
          decoding="async"
          className="deck-image"
        />
      )}
    </>
  );
}
