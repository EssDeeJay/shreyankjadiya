import { JsonLd } from "@/components/json-ld";
import { PlayInView } from "@/components/play-in-view";
import { ProjectVisual } from "@/components/project-visual";
import { PROJECT_PAGES } from "@/data/projects";
import { formatDate } from "@/lib/format";
import { graph, projectNodes } from "@/lib/schema";
import { SITE, absoluteUrl } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECT_PAGES.map(({ slug }) => ({ slug }));
}

const find = (slug: string) => PROJECT_PAGES.find((project) => project.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = find((await params).slug);
  if (!project) return {};
  const { page, slug } = project;
  const path = `/projects/${slug}`;
  return {
    title: page.seoTitle,
    description: page.seoDescription,
    alternates: {
      canonical: path,
      types: { "text/markdown": absoluteUrl(`/markdown${path}`) },
    },
    openGraph: {
      type: "article",
      url: path,
      title: page.heading,
      description: page.seoDescription,
      siteName: SITE.name,
      locale: SITE.locale,
      publishedTime: page.published,
      modifiedTime: page.updated,
      authors: [SITE.url],
      tags: project.tech,
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = find((await params).slug);
  if (!project) notFound();
  const { page } = project;

  return (
    <article className="page pb-20 pt-36 lg:pt-44">
      <JsonLd data={graph(...projectNodes(project))} />
      <PlayInView />
      <header>
        <h1 className="display-l max-w-[18ch]">{page.heading}</h1>
        <p className="mt-7 max-w-[42rem] text-lead text-soft">{page.lead}</p>
        {project.links && (
          <div className="mt-8 flex flex-wrap gap-3">
            {project.links.map((link, i) => (
              <a
                key={link.url}
                href={link.url}
                rel="noopener"
                className={i ? "button button-quiet" : "button"}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <div className="project-visual mt-14" style={{ "--glow": project.glow } as CSSProperties}>
        <ProjectVisual project={project} />
      </div>

      <dl className="facts mt-12">
        {page.facts.map((fact) => (
          <div key={fact.label}>
            <dt className="text-small text-soft">{fact.label}</dt>
            <dd className="mt-1 font-semibold">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-20 grid gap-16 lg:mt-28 lg:gap-20">
        {page.sections.map((section) => (
          <section key={section.heading} className="grid gap-x-20 gap-y-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <h2 className="display-m">{section.heading}</h2>
            <div className="grid max-w-[40rem] gap-5">
              {section.text?.map((text) => <p key={text}>{text}</p>)}
              {section.points && (
                <ul className="ticks">
                  {section.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}

        {page.releases && (
          <section className="grid gap-x-20 gap-y-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <h2 className="display-m">Release history</h2>
            <ul className="rows max-w-[40rem]">
              {page.releases.map((release) => (
                <li key={release.version}>
                  <div>
                    <h3 className="font-semibold">Version {release.version}</h3>
                    <p className="mt-1 text-soft">{release.text}</p>
                  </div>
                  <p className="text-small text-soft">
                    <time dateTime={release.date}>{formatDate(release.date)}</time>
                  </p>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <p className="mt-20 max-w-[42rem] border-t border-line pt-7 text-soft">
        Written by{" "}
        <Link href="/" className="ulink text-ink">
          {SITE.name}
        </Link>
        , a {SITE.jobTitle} in Toronto who specializes in Shopify, React Native and Salesforce.
      </p>
      <p className="mt-3">
        <Link href="/#projects" className="ulink inline-flex min-h-[2.75rem] items-center">
          All projects
        </Link>
      </p>
    </article>
  );
}
