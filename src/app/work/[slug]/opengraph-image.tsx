import { WORK, getWork } from "@/data/work";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "Project by Shreyank Jadiya";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return WORK.map(({ slug }) => ({ slug }));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const work = getWork((await params).slug)!;
  return ogImage({ title: work.title, footer: work.role });
}
