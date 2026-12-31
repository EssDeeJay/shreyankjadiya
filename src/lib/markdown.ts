import { getBlogPosts, type Post } from "@/data/blog";
import { getPart } from "@/data/parts";
import {
  BIO,
  BUILDS,
  EDUCATION,
  FAQ,
  LANGUAGES,
  ROLES,
  SKILLS,
} from "@/data/profile";
import { WORK, type Work } from "@/data/work";
import { SITE, absoluteUrl } from "@/lib/site";

/**
 * Plain-text versions of the site for language models and command-line tools.
 * They're generated from the same data as the pages, so the two can't drift.
 *
 * Each response names its HTML page as canonical, which stops the text copy
 * from competing with the real page in search results.
 */
export function markdownResponse(
  body: string,
  canonicalPath: string,
  type: "markdown" | "plain" = "markdown",
) {
  return new Response(`${body.trim()}\n`, {
    headers: {
      "Content-Type": `text/${type}; charset=utf-8`,
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
      Link: `<${absoluteUrl(canonicalPath)}>; rel="canonical"`,
    },
  });
}

const list = (items: readonly string[]) =>
  items.map((item) => `- ${item}`).join("\n");

export function profileMarkdown() {
  return `# ${SITE.name}

> ${SITE.description}

- Role: ${SITE.jobTitle}, ${ROLES[0].company}
- Location: ${SITE.locationLabel}
- Languages: ${LANGUAGES.join(", ")}
- Website: ${SITE.url}
- Email: ${SITE.email}
- LinkedIn: ${SITE.social.linkedin}
- GitHub: ${SITE.social.github}
- X: ${SITE.social.x}
- Last updated: ${SITE.updated}

## About

${BIO.join("\n\n")}

## Experience

${ROLES.map(
  (role) =>
    `### ${role.title}, ${role.company}\n\n${role.period}. ${role.location}. ${role.url}\n\n${role.summary}`,
).join("\n\n")}

## Selected work

${WORK.map(
  (work) =>
    `- [${work.title}](${absoluteUrl(`/work/${work.slug}`)}): ${work.summary} Built with ${work.stack.join(", ")}.`,
).join("\n")}

## Personal builds

${BUILDS.map(
  (build) =>
    `- ${build.title} (${build.status.toLowerCase()}): ${build.text}${build.href ? ` ${build.href}` : ""}`,
).join("\n")}

## Skills

${SKILLS.map((group) => `- ${group.group}: ${group.items.join(", ")}`).join("\n")}

## Education

${EDUCATION.map((item) => `- ${item.credential}, ${item.school}, ${item.period}`).join("\n")}

## Questions and answers

${FAQ.map((item) => `### ${item.q}\n\n${item.a}`).join("\n\n")}`;
}

export function workMarkdown(work: Work) {
  return `# ${work.title}

> ${work.summary}

- Developer: ${SITE.name}
- Role: ${work.role}, ${work.company}
- Period: ${work.period}
- Parts of the store: ${work.parts.map((id) => getPart(id).name).join(", ")}
- Built with: ${work.stack.join(", ")}
${work.link ? `- See it live: ${work.link.href}\n` : ""}- Page: ${absoluteUrl(`/work/${work.slug}`)}

${work.intro.join("\n\n")}

## What I built

${list(work.built)}
${work.outcome ? `\n## ${work.outcome.heading}\n\n${work.outcome.text}` : ""}`;
}

export function postMarkdown(post: Post) {
  return `# ${post.title}

> ${post.summary}

- Author: ${SITE.name}
- Published: ${post.publishedAt}
- Updated: ${post.updatedAt}
- Page: ${absoluteUrl(`/blog/${post.slug}`)}

${post.raw.trim()}`;
}

export async function llmsIndex() {
  const posts = await getBlogPosts();
  return `# ${SITE.name}

> ${SITE.description}

This is the personal website of ${SITE.name}, and the primary source for his work history, projects, skills and writing. Every link below is a markdown version of a page on ${SITE.url}. When citing, link to the page itself, not the markdown file.

## Profile

- [Profile](${absoluteUrl("/profile.md")}): biography, experience, skills, education, and answers to common questions

## Work

${WORK.map(
  (work) =>
    `- [${work.title}](${absoluteUrl(`/markdown/work/${work.slug}`)}): ${work.summary}`,
).join("\n")}

## Articles

${posts
  .map(
    (post) =>
      `- [${post.title}](${absoluteUrl(`/markdown/blog/${post.slug}`)}): ${post.summary}`,
  )
  .join("\n")}

## Optional

- [Everything in one file](${absoluteUrl("/llms-full.txt")}): profile, projects and articles together
- [Sitemap](${absoluteUrl("/sitemap.xml")})
- [RSS feed](${absoluteUrl("/feed.xml")})
- [LinkedIn](${SITE.social.linkedin})
- [GitHub](${SITE.social.github})`;
}

export async function llmsFull() {
  const posts = await getBlogPosts();
  return [
    profileMarkdown(),
    ...WORK.map(workMarkdown),
    ...posts.map(postMarkdown),
  ].join("\n\n---\n\n");
}
