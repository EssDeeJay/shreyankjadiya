import { getBlogPosts, getPost } from "@/data/blog";
import { markdownResponse, postMarkdown } from "@/lib/markdown";

export const dynamic = "force-static";
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getBlogPosts()).map(({ slug }) => ({ slug }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const post = await getPost((await params).slug);
  if (!post) return new Response("Not found", { status: 404 });
  return markdownResponse(postMarkdown(post), `/blog/${post.slug}`);
}
