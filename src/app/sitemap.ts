import { getBlogPosts } from "@/data/blog";
import { WORK } from "@/data/work";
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
      images: [absoluteUrl(SITE.image.path)],
    },
    { url: absoluteUrl("/work"), lastModified: SITE.updated },
    { url: absoluteUrl("/about"), lastModified: SITE.updated },
    { url: absoluteUrl("/blog"), lastModified: newestPost },
    ...WORK.map((work) => ({
      url: absoluteUrl(`/work/${work.slug}`),
      lastModified: work.updated,
      images: work.media.map((media) => absoluteUrl(media.image)),
    })),
    ...posts.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: post.updatedAt,
    })),
  ];
}
