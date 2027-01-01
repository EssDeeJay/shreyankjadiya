import fs from "node:fs";
import path from "node:path";
import type { Element, Root } from "hast";
import matter from "gray-matter";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";

const CONTENT_DIR = path.join(process.cwd(), "content");
const WORDS_PER_MINUTE = 220;

export type Post = {
  slug: string;
  title: string;
  /** Shorter title for the browser tab and search results. */
  seoTitle: string;
  summary: string;
  publishedAt: string;
  updatedAt: string;
  topics: string[];
  words: number;
  minutes: number;
  html: string;
  raw: string;
};

/**
 * Real sizes of the screenshots hosted on S3. With width and height set, the
 * browser reserves the space and the text doesn't jump when they load.
 */
const IMAGE_SIZES: Record<string, [number, number]> = {
  "ss_shopify_app.PNG": [1269, 54],
  "ss_mongo_connect.PNG": [1367, 1263],
  "ss_mongo_ip_config.PNG": [3806, 1492],
};

function rehypeImages() {
  return (tree: Root) => {
    const visit = (node: Root | Element) => {
      for (const child of node.children) {
        if (child.type !== "element") continue;
        if (child.tagName === "img") {
          const file = String(child.properties.src).split("/").pop() ?? "";
          const size = IMAGE_SIZES[file];
          child.properties.loading = "lazy";
          child.properties.decoding = "async";
          if (size) [child.properties.width, child.properties.height] = size;
        }
        visit(child);
      }
    };
    visit(tree);
  };
}

async function markdownToHtml(markdown: string) {
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(rehypeImages)
    .use(rehypePrettyCode, {
      theme: { light: "github-light-high-contrast", dark: "github-dark" },
      keepBackground: false,
    })
    .use(rehypeStringify)
    .process(markdown);
  return String(file);
}

async function readPost(slug: string): Promise<Post> {
  const source = fs.readFileSync(path.join(CONTENT_DIR, `${slug}.mdx`), "utf8");
  const { content, data } = matter(source);
  const words = content.split(/\s+/).filter(Boolean).length;
  return {
    slug,
    title: data.title,
    seoTitle: data.seoTitle ?? data.title,
    summary: data.summary,
    publishedAt: data.publishedAt,
    updatedAt: data.updatedAt ?? data.publishedAt,
    topics: data.topics ?? [],
    words,
    minutes: Math.max(1, Math.round(words / WORDS_PER_MINUTE)),
    html: await markdownToHtml(content),
    raw: content,
  };
}

function getSlugs() {
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => path.basename(file, ".mdx"));
}

/** Newest first. */
export async function getBlogPosts() {
  const posts = await Promise.all(getSlugs().map(readPost));
  return posts.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function getPost(slug: string) {
  return getSlugs().includes(slug) ? readPost(slug) : undefined;
}
