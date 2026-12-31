import { JsonLd } from "@/components/json-ld";
import { Recording } from "@/components/recording";
import { StackStory } from "@/components/stack/stack-story";
import { getBlogPosts } from "@/data/blog";
import { EDUCATION, HERO, LAYERS, ROLES, SKILLS, SUMMARY } from "@/data/profile";
import { HOBBY_PROJECTS, PROJECTS } from "@/data/projects";
import { formatDate } from "@/lib/format";
import {
  PERSON_ID,
  WEBSITE_ID,
  graph,
  personNode,
  projectListNode,
  websiteNode,
} from "@/lib/schema";
import { SITE, absoluteUrl } from "@/lib/site";
import type { Metadata } from "next";
import Image from "next/image";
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
);

function Hero() {
  return (
    <div className="page story-hero-inner">
      <h1 className="display-xl">
        <span className="flex items-center gap-[0.22em]">
          Hi, I’m
          <Image
            src="/me-close.jpg"
            alt=""
            width={802}
            height={471}
            sizes="180px"
            preload
            className="hero-photo"
          />
        </span>{" "}
        <span className="block">Shreyank{" "}</span>
        <span className="block">Jadiya</span>
      </h1>
      <p className="mt-7 max-w-[33rem] text-lead text-soft">{HERO}</p>
      <div data-hero-end className="mt-9 flex flex-wrap gap-3">
        <a href="#projects" className="button">
          See my projects
        </a>
        <a href={`mailto:${SITE.email}`} className="button button-quiet">
          Email me
        </a>
      </div>
    </div>
  );
}

export default async function HomePage() {
  const posts = await getBlogPosts();

  return (
    <>
      <JsonLd data={schema} />

      <StackStory layers={LAYERS} hero={<Hero />}>
        <section aria-labelledby="layers">
          <h2 id="layers" className="sr-only">
            The six layers of a store I build
          </h2>
          <ol>
            {LAYERS.map((layer, i) => (
              <li key={layer.name} id={`layer-${i + 1}`} data-step={i} className="story-step">
                <div className="page">
                  <div className="story-text">
                    <p className="story-count" aria-hidden="true">
                      {i + 1}
                      <span> of {LAYERS.length}</span>
                    </p>
                    <h3 className="display-l">{layer.name}</h3>
                    <p className="mt-5 text-lead text-soft">{layer.text}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </StackStory>

      <section aria-labelledby="about" className="page section grid items-center gap-x-20 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <Image
          src={SITE.image.path}
          alt={`${SITE.name}, smiling outdoors in a cap, glasses and a green plaid jacket`}
          width={SITE.image.width}
          height={SITE.image.height}
          sizes="(min-width: 1080px) 500px, 100vw"
          className="w-full max-w-[34rem] rounded-[1.75rem]"
        />
        <div>
          <h2 id="about" className="display-m">
            About Shreyank Jadiya
          </h2>
          <p className="statement mt-8">
            {SUMMARY[0].split(" ").map((word, i) => (
              <span key={i}>{word} </span>
            ))}
          </p>
          <p className="mt-8 max-w-[38rem] text-soft">{SUMMARY[1]}</p>
        </div>
      </section>

      <section aria-labelledby="work" className="page section grid gap-x-20 gap-y-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <h2 id="work" className="display-l lg:sticky lg:top-32">
            Work experience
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

      <section aria-labelledby="projects" className="page section">
        <h2 id="projects" className="display-l">
          Check out my latest work
        </h2>
        <p className="mt-6 max-w-[38rem] text-lead text-soft">
          I’ve worked on a variety of projects, from simple websites to complex
          web applications. Here are a few of them.
        </p>
        <ol className="deck" style={{ "--count": PROJECTS.length } as CSSProperties}>
          {PROJECTS.map((project, i) => (
            <li key={project.slug} style={{ "--i": i, "--glow": project.glow } as CSSProperties}>
              <article className="deck-card">
                <div className="deck-text">
                  <div>
                    <p className="text-small text-soft">{project.period}</p>
                    <h3 className="display-m mt-2">{project.title}</h3>
                    <p className="mt-4">{project.text}</p>
                  </div>
                  <div>
                    <p className="text-small text-soft">
                      <span className="sr-only">Built with </span>
                      {project.tech.join(", ")}
                    </p>
                    <a
                      href={project.url}
                      rel="noopener"
                      className="button mt-5"
                      aria-label={`Visit website: ${project.title}`}
                    >
                      Visit website
                    </a>
                  </div>
                </div>
                <Recording
                  slug={project.slug}
                  alt={project.alt}
                  width={project.width}
                  height={project.height}
                />
              </article>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="hobby" className="page section">
        <div className="grid gap-x-20 gap-y-6 lg:grid-cols-2">
          <h2 id="hobby" className="display-l">
            Building things that make a difference
          </h2>
          <p className="self-end text-soft">
            I like to make things that make a difference, and my hands are never
            tired until I make something that amazes me. In my spare time I
            explore the web with exciting projects of my own. Learning by myself
            lets me see my mistakes, find the solution, and carry it into
            production projects.
          </p>
        </div>
        <ul className="hobby mt-14">
          {HOBBY_PROJECTS.map((project) => (
            <li key={project.title}>
              <p className="text-small text-soft">{project.period}</p>
              <h3 className="display-s mt-2">{project.title}</h3>
              <p className="mt-3 text-soft">{project.text}</p>
              {project.url && (
                <a
                  href={project.url}
                  rel="noopener"
                  className="ulink mt-4 inline-flex min-h-[2.75rem] items-center"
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
    </>
  );
}
