import { JsonLd } from "@/components/json-ld";
import { getBlogPosts, getPost } from "@/data/blog";
import { formatDate } from "@/lib/format";
import { breadcrumbs, graph, personRef } from "@/lib/schema";
import { SITE, absoluteUrl } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getBlogPosts()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  const path = `/blog/${post.slug}`;
  return {
    title: post.seoTitle,
    description: post.summary,
    alternates: {
      canonical: path,
      types: { "text/markdown": absoluteUrl(`/markdown${path}`) },
    },
    openGraph: {
      type: "article",
      url: path,
      title: post.title,
      description: post.summary,
      siteName: SITE.name,
      locale: SITE.locale,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [SITE.url],
      tags: post.topics,
    },
  };
}

export default async function PostPage({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  const url = absoluteUrl(`/blog/${post.slug}`);

  return (
    <article>
      <JsonLd
        data={graph(
          {
            "@type": "BlogPosting",
            "@id": `${url}#article`,
            headline: post.title,
            description: post.summary,
            datePublished: post.publishedAt,
            dateModified: post.updatedAt,
            wordCount: post.words,
            keywords: post.topics.join(", "),
            image: `${url}/opengraph-image`,
            url,
            mainEntityOfPage: url,
            inLanguage: SITE.language,
            author: personRef,
            publisher: personRef,
            isPartOf: { "@id": `${absoluteUrl("/blog")}#blog` },
          },
          breadcrumbs([
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        )}
      />
      <div className="page pb-16 pt-40 lg:pt-48">
        <div className="mx-auto max-w-[46rem]">
          <h1 className="display-l">{post.title}</h1>
          <p className="mt-6 text-soft">
            By{" "}
            <Link href="/" className="ulink text-ink">
              {SITE.name}
            </Link>
            , <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            {post.updatedAt !== post.publishedAt && (
              <>
                {" "}
                (updated <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>)
              </>
            )}
            . {post.minutes} min read.
          </p>
          <div className="article mt-14" dangerouslySetInnerHTML={{ __html: post.html }} />
          <p className="mt-16 border-t border-line pt-6 text-soft">
            Written by{" "}
            <Link href="/" className="ulink text-ink">
              {SITE.name}
            </Link>
            , a {SITE.jobTitle} in Toronto who specializes in Shopify, React Native and Salesforce.
          </p>
          <p className="mt-4">
            <Link href="/blog" className="ulink">
              All articles
            </Link>
          </p>
        </div>
      </div>
    </article>
  );
}
