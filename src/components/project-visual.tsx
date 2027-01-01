import { FlowDiagram } from "@/components/flow-diagram";
import type { Project } from "@/data/projects";
import Image from "next/image";

export function ProjectVisual({ project, id = project.slug }: { project: Project; id?: string }) {
  return (
    <>
      {project.flow && <FlowDiagram flow={project.flow} id={id} />}
      {project.image && (
        <Image
          {...project.image}
          alt={project.image.alt}
          sizes="(min-width: 1000px) 780px, 100vw"
          className="deck-image"
        />
      )}
    </>
  );
}
