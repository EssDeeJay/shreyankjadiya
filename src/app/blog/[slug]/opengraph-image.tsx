import { getBlogPosts, getPost } from "@/data/blog";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "Article by Shreyank Jadiya";
export const size = ogSize;
export const contentType = "image/png";

export async function generateStaticParams() {
  return (await getBlogPosts()).map(({ slug }) => ({ slug }));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const post = (await getPost((await params).slug))!;
  return ogImage({ title: post.title, footer: `${post.minutes} min read` });
}
