import { getBlogPosts } from "@/data/blog";
import { PROJECTS } from "@/data/projects";
import { SITE, absoluteUrl } from "@/lib/site";
import type { MetadataRoute } from "next";

/** Real modification dates only. Google ignores priority and changefreq. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getBlogPosts();
  const newestPost = posts.map((post) => post.updatedAt).sort().at(-1);

  return [
    {
      url: SITE.url,
      lastModified: SITE.updated,
      images: [
        absoluteUrl(SITE.image.path),
        ...PROJECTS.flatMap((project) => (project.image ? [absoluteUrl(project.image.src)] : [])),
      ],
    },
    { url: absoluteUrl("/blog"), lastModified: newestPost },
    ...posts.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: post.updatedAt,
    })),
  ];
}
