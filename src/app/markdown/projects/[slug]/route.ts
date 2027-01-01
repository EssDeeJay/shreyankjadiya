import { PROJECT_PAGES } from "@/data/projects";
import { markdownResponse, projectMarkdown } from "@/lib/markdown";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECT_PAGES.map(({ slug }) => ({ slug }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const project = PROJECT_PAGES.find((item) => item.slug === slug);
  if (!project) return new Response("Not found", { status: 404 });
  return markdownResponse(projectMarkdown(project), `/projects/${slug}`);
}
