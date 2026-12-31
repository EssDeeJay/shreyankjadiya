import { WORK, getWork } from "@/data/work";
import { markdownResponse, workMarkdown } from "@/lib/markdown";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return WORK.map(({ slug }) => ({ slug }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const work = getWork((await params).slug);
  if (!work) return new Response("Not found", { status: 404 });
  return markdownResponse(workMarkdown(work), `/work/${work.slug}`);
}
