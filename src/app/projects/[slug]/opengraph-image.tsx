import { PROJECT_PAGES } from "@/data/projects";
import { ogImage, ogSize } from "@/lib/og";
import { SITE } from "@/lib/site";

export const alt = `Project by ${SITE.name}`;
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return PROJECT_PAGES.map(({ slug }) => ({ slug }));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { page } = PROJECT_PAGES.find((project) => project.slug === slug)!;
  return ogImage({ title: page.heading, footer: SITE.jobTitle });
}
