import { getBlogPosts, type Post } from "@/data/blog";
import { EDUCATION, HERO, LAYERS, ROLES, SKILLS, SPECIALTIES, SUMMARY } from "@/data/profile";
import { EXPERIMENTS, PROJECTS } from "@/data/projects";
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

export function profileMarkdown() {
  return `# ${SITE.name}

> ${SITE.description}

- Role: ${SITE.jobTitle}
- Specialties: ${SPECIALTIES.join(", ")}
- Works at: ${ROLES[0].company}, as ${ROLES[0].title}
- Location: ${SITE.locationLabel}
- Website: ${SITE.url}
- Phone: ${SITE.phone.label}
- Email: ${SITE.email}
- LinkedIn: ${SITE.social.linkedin}
- GitHub: ${SITE.social.github}
- X: ${SITE.social.x}
- Last updated: ${SITE.updated}

## About

${HERO}

${SUMMARY.join("\n\n")}

## What he builds

${LAYERS.map((layer) => `- ${layer.name}: ${layer.text}`).join("\n")}

## Work experience

${ROLES.map(
  (role) =>
    `### ${role.title}, ${role.company}\n\n${role.start} to ${role.end}. ${role.location}. ${role.url}\n\n${role.text.map((text) => `- ${text}`).join("\n")}`,
).join("\n\n")}

## Projects

${PROJECTS.map(
  (project) =>
    `### ${project.title}\n\n${project.status}.${project.link ? ` ${project.link.url}` : ""}\n\n${project.text}\n\n${project.points.map((point) => `- ${point}`).join("\n")}\n\nBuilt with ${project.tech.join(", ")}.`,
).join("\n\n")}

## Experiments

${EXPERIMENTS.map(
  (project) =>
    `- ${project.title}: ${project.text} ${project.tech}.${project.url ? ` ${project.url}` : ""}`,
).join("\n")}

## Skills

${SKILLS.join(", ")}

## Education

${EDUCATION.map((item) => `- ${item.credential}, ${item.school}, ${item.period}`).join("\n")}`;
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

- [Profile](${absoluteUrl("/profile.md")}): biography, work experience, projects, skills and education

## Articles

${posts
  .map(
    (post) =>
      `- [${post.title}](${absoluteUrl(`/markdown/blog/${post.slug}`)}): ${post.summary}`,
  )
  .join("\n")}

## Optional

- [Everything in one file](${absoluteUrl("/llms-full.txt")}): profile and articles together
- [Sitemap](${absoluteUrl("/sitemap.xml")})
- [RSS feed](${absoluteUrl("/feed.xml")})
- [LinkedIn](${SITE.social.linkedin})
- [GitHub](${SITE.social.github})`;
}

export async function llmsFull() {
  const posts = await getBlogPosts();
  return [
    profileMarkdown(),
    ...posts.map(postMarkdown),
  ].join("\n\n---\n\n");
}
