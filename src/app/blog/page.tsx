import { JsonLd } from "@/components/json-ld";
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
      <div className="page pb-24 pt-40 lg:pt-52">
        <h1 className="display-xl">Articles</h1>
        <p className="mt-6 max-w-[36rem] text-lead text-soft">
          Practical Shopify Plus, ecommerce engineering and full-stack
          development articles.
        </p>
        <ul className="rows mt-16 lg:mt-24">
          {posts.map((post) => (
            <li key={post.slug}>
              <div>
                <h2 className="display-m">
                  <Link href={`/blog/${post.slug}`} className="hover-line">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 max-w-[42rem] text-soft">{post.summary}</p>
              </div>
              <p className="text-small text-soft sm:pt-3 sm:text-right">
                <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                <br />
                {post.minutes} min read
              </p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
