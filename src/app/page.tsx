import { JsonLd } from "@/components/json-ld";
import { PlayInView } from "@/components/play-in-view";
import { ProjectVisual } from "@/components/project-visual";
import { StackStory } from "@/components/stack/stack-story";
import { getBlogPosts } from "@/data/blog";
import { ANSWERS, EDUCATION, HERO, LAYERS, ROLES, SKILLS, SPECIALTY_LINE, SUMMARY } from "@/data/profile";
import { EXPERIMENTS, PROJECTS } from "@/data/projects";
import { formatDate } from "@/lib/format";
import {
  PERSON_ID,
  WEBSITE_ID,
  graph,
  personNode,
  answersNode,
  projectListNode,
  websiteNode,
} from "@/lib/schema";
import { SITE, absoluteUrl } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    types: {
      "text/markdown": absoluteUrl("/profile.md"),
      "application/rss+xml": absoluteUrl("/feed.xml"),
    },
  },
  openGraph: {
    type: "profile",
    url: SITE.url,
    title: SITE.title,
    description: SITE.description,
    siteName: SITE.name,
    locale: SITE.locale,
    firstName: SITE.firstName,
    lastName: SITE.lastName,
    username: SITE.handle,
  },
};

const schema = graph(
  {
    "@type": "ProfilePage",
    "@id": `${SITE.url}/#profile`,
    url: SITE.url,
    name: SITE.title,
    description: SITE.description,
    inLanguage: SITE.language,
    dateModified: SITE.updated,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": PERSON_ID },
  },
  personNode(),
  websiteNode(),
  projectListNode(),
  answersNode(),
);

function Hero() {
  return (
    <div className="page story-hero-inner">
      <div data-hero-copy className="hero-copy">
        <h1>
          <span className="hero-name">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/me-hero.webp" alt="" width={264} height={155} className="hero-photo" />
            <span>
              {SITE.name}
              <span className="sr-only">, </span>
              <span className="block font-normal text-soft">{SITE.jobTitle}</span>
            </span>
          </span>{" "}
          <span className="hero-headline">
            I make things <br />
            that makes a <br />
            <mark className="highlight">difference</mark>.
          </span>
        </h1>
        <p className="mt-5 max-w-[33rem] text-soft sm:mt-6 sm:text-lead">{HERO}</p>
        <p className="mt-3 font-semibold sm:mt-4 sm:text-lead">{SPECIALTY_LINE}</p>
        <div className="mt-7 flex flex-wrap gap-2.5 sm:mt-8 sm:gap-3">
          <a href="#projects" className="button">
            See projects
          </a>
          <a href={SITE.phone.href} className="button button-quiet">
            <span className="sr-only">Call </span>
            {SITE.phone.label}
          </a>
        </div>
      </div>
    </div>
  );
}

export default async function HomePage() {
  const posts = await getBlogPosts();

  return (
    // One element, so the router knows where the top of the page is.
    <div>
      <JsonLd data={schema} />
      <PlayInView />

      <StackStory
        layers={LAYERS}
        heading="The six layers I build to automate a business"
        hero={<Hero />}
      />

      <section aria-labelledby="about" className="page section grid items-center gap-x-20 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/me-1040.webp"
          srcSet="/me-560.webp 560w, /me-1040.webp 1040w"
          sizes="(min-width: 1080px) 500px, 100vw"
          alt={`${SITE.name}, smiling outdoors in a cap, glasses and a green plaid jacket`}
          width={1040}
          height={1040}
          loading="lazy"
          decoding="async"
          className="w-full max-w-[34rem] rounded-[1.75rem]"
        />
        <div>
          <h2 id="about" className="display-m">
            About Shreyank Jadiya
          </h2>
          <p className="statement mt-8">
            {SUMMARY[0]}
          </p>
          <p className="mt-8 max-w-[38rem] text-soft">{SUMMARY[1]}</p>
        </div>
      </section>

      <section aria-labelledby="projects" className="page section">
        <h2 id="projects" className="display-l max-w-[15ch]">
          Automation and integration projects
        </h2>
        <ol className="deck" style={{ "--count": PROJECTS.length } as CSSProperties}>
          {PROJECTS.map((project, i) => (
            <li key={project.slug} id={project.slug} style={{ "--i": i, "--glow": project.glow } as CSSProperties}>
              <article className="deck-card">
                <div className="deck-text">
                  <div>
                    <p className="text-small text-soft">{project.status}</p>
                    <h3 className="display-m mt-2">{project.title}</h3>
                    <p className="mt-4">{project.text}</p>
                    <ul className="ticks mt-5">
                      {project.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-small text-soft">
                      <span className="sr-only">Built with </span>
                      {project.tech.join(", ")}
                    </p>
                    {(project.links || project.page) && (
                      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                        {project.links?.map((link, n) => (
                          <a
                            key={link.url}
                            href={link.url}
                            rel="noopener"
                            className={n ? "button button-quiet -ml-2.5" : "button"}
                          >
                            {link.label}
                          </a>
                        ))}
                        {project.page && (
                          <Link
                            href={`/projects/${project.slug}`}
                            className="ulink inline-flex min-h-[2.75rem] items-center"
                            aria-label={`How it’s built: ${project.title}`}
                          >
                            How it’s built
                          </Link>
                        )}
                      </div>
                    )}
                  </div>
                </div>
                <ProjectVisual project={project} />
              </article>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="work" className="page section grid gap-x-20 gap-y-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <h2 id="work" className="display-l lg:sticky lg:top-32">
            Experience
          </h2>
        </div>
        <ol className="timeline">
          {ROLES.map((role) => (
            <li key={role.company}>
              <p className="text-small text-soft">
                {role.start} to {role.end}
              </p>
              <h3 className="display-m mt-1">
                <a href={role.url} rel="noopener" className="hover-line">
                  {role.company}
                </a>
              </h3>
              <p className="mt-2 font-semibold">{role.title}</p>
              <p className="text-soft">{role.location}</p>
              <ul className="mt-5 grid gap-3 text-soft">
                {role.text.map((text) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="experiments" className="page section">
        <div className="grid gap-x-20 gap-y-6 lg:grid-cols-2">
          <h2 id="experiments" className="display-l">
            Experiments
          </h2>
          <p className="self-end text-soft">
            Smaller tools I’ve built or prototyped to test an idea. What works
            goes into production projects.
          </p>
        </div>
        <ul className="hobby mt-14">
          {EXPERIMENTS.map((project) => (
            <li key={project.title}>
              <h3 className="display-s">{project.title}</h3>
              <p className="mt-3 text-soft">{project.text}</p>
              <p className="mt-3 text-small text-soft">
                <span className="sr-only">Built with </span>
                {project.tech}
              </p>
              {project.url && (
                <a
                  href={project.url}
                  rel="noopener"
                  className="ulink mt-2 inline-flex min-h-[2.75rem] items-center"
                  aria-label={`View on GitHub: ${project.title}`}
                >
                  View on GitHub
                </a>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="skills" className="page section">
        <h2 id="skills" className="display-l">
          Skills
        </h2>
        <ul className="skills mt-10">
          {SKILLS.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="education" className="page section grid gap-x-20 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <h2 id="education" className="display-l">
          Education
        </h2>
        <ul className="rows">
          {EDUCATION.map((item) => (
            <li key={item.credential}>
              <div>
                <h3 className="text-lead font-semibold">{item.credential}</h3>
                <p className="mt-1 text-soft">{item.school}</p>
              </div>
              <p className="text-small text-soft">{item.period}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="answers" className="page section grid gap-x-20 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <h2 id="answers" className="display-l lg:sticky lg:top-32">
            Quick answers
          </h2>
        </div>
        <dl className="answers">
          {ANSWERS.map((item) => (
            <div key={item.q}>
              <dt className="text-lead font-semibold">{item.q}</dt>
              <dd className="mt-2 text-soft">
                <p>{item.a}</p>
                {item.link && (
                  <p>
                    <Link href={item.link.href} className="ulink inline-flex min-h-[2.75rem] items-center text-ink">
                      {item.link.label}
                    </Link>
                  </p>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="blog" className="page section grid gap-x-20 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <h2 id="blog" className="display-l">
          From the blog
        </h2>
        <ul className="rows">
          {posts.slice(0, 4).map((post) => (
            <li key={post.slug}>
              <div>
                <h3 className="text-lead font-semibold">
                  <Link href={`/blog/${post.slug}`} className="hover-line">
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-1 text-soft">{post.summary}</p>
              </div>
              <p className="text-small text-soft">
                <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
