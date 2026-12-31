import { JsonLd } from "@/components/json-ld";
import { PageBand } from "@/components/page-band";
import { getBlogPosts } from "@/data/blog";
import { formatDate } from "@/lib/format";
import { breadcrumbs, graph, personRef } from "@/lib/schema";
import { SITE, absoluteUrl } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";

const title = "Shopify Development Blog";
const description =
  "Shopify app tutorials and notes on ecommerce development by Shreyank Jadiya, a full-stack Shopify Plus developer in Toronto.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/blog",
    types: { "application/rss+xml": absoluteUrl("/feed.xml") },
  },
  openGraph: { title, description, url: "/blog", siteName: SITE.name, locale: SITE.locale, type: "website" },
};

export default async function BlogPage() {
  const posts = await getBlogPosts();
  return (
    <>
      <JsonLd
        data={graph(
          {
            "@type": "Blog",
            "@id": `${absoluteUrl("/blog")}#blog`,
            url: absoluteUrl("/blog"),
            name: `${title} by ${SITE.name}`,
            description,
            inLanguage: SITE.language,
            author: personRef,
            blogPost: posts.map((post) => ({
              "@type": "BlogPosting",
              "@id": `${absoluteUrl(`/blog/${post.slug}`)}#article`,
              headline: post.title,
              description: post.summary,
              datePublished: post.publishedAt,
              dateModified: post.updatedAt,
              url: absoluteUrl(`/blog/${post.slug}`),
              author: personRef,
            })),
          },
          breadcrumbs([{ name: "Blog", path: "/blog" }]),
        )}
      />
      <PageBand
        title="Notes from the Shopify side"
        lead="Tutorials for problems I’ve had to solve myself, and the occasional story."
      />
      <ul className="page pb-20 pt-6 lg:pb-28">
        {posts.map((post) => (
          <li
            key={post.slug}
            className="grid gap-x-12 gap-y-2 border-b border-line py-10 md:grid-cols-[minmax(0,12rem)_minmax(0,1fr)]"
          >
            <p className="text-small text-soft md:pt-2">
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              <br />
              {post.minutes} min read
            </p>
            <div>
              <h2 className="text-h3">
                <Link href={`/blog/${post.slug}`} className="decoration-2 underline-offset-[6px] hover:underline">
                  {post.title}
                </Link>
              </h2>
              <p className="mt-3 max-w-prose">{post.summary}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
