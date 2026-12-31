import { JsonLd } from "@/components/json-ld";
import { PageBand } from "@/components/page-band";
import { PartMarkers } from "@/components/part-markers";
import { StoreDiagram } from "@/components/store-diagram";
import { WorkMedia } from "@/components/work-media";
import { WORK, getWork } from "@/data/work";
import { breadcrumbs, graph, personRef, workNode } from "@/lib/schema";
import { SITE, absoluteUrl } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return WORK.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const work = getWork((await params).slug);
  if (!work) return {};
  const path = `/work/${work.slug}`;
  return {
    title: work.seoTitle,
    description: work.seoDescription,
    alternates: {
      canonical: path,
      types: { "text/markdown": absoluteUrl(`/markdown${path}`) },
    },
    openGraph: {
      type: "article",
      url: path,
      title: work.seoTitle,
      description: work.seoDescription,
      siteName: SITE.name,
      locale: SITE.locale,
      modifiedTime: work.updated,
      authors: [SITE.url],
    },
  };
}

export default async function WorkDetailPage({ params }: Props) {
  const work = getWork((await params).slug);
  if (!work) notFound();

  const url = absoluteUrl(`/work/${work.slug}`);
  const next = WORK[(WORK.indexOf(work) + 1) % WORK.length];
  const [lead, ...more] = work.media;

  return (
    <article>
      <JsonLd
        data={graph(
          {
            "@type": "WebPage",
            "@id": `${url}#page`,
            url,
            name: work.seoTitle,
            description: work.seoDescription,
            inLanguage: SITE.language,
            dateModified: work.updated,
            author: personRef,
            mainEntity: { "@id": `${url}#work` },
          },
          workNode(work),
          breadcrumbs([
            { name: "Work", path: "/work" },
            { name: work.title, path: `/work/${work.slug}` },
          ]),
        )}
      />

      <PageBand
        title={work.title}
        lead={work.summary}
        aside={
          <div className="diagram mx-auto w-full max-w-[20rem] [--gap:72px] max-md:hidden [&_.callout-label]:hidden">
            <div className="-mb-[24%] -mt-[6%]">
              <StoreDiagram lit={work.parts} labels={false} />
            </div>
          </div>
        }
      >
        <dl className="mt-8 grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-[auto_auto_1fr]">
          <div>
            <dt className="text-small">Role</dt>
            <dd className="font-semibold">{work.role}</dd>
          </div>
          <div>
            <dt className="text-small">Company</dt>
            <dd className="font-semibold">{work.company}</dd>
          </div>
          <div>
            <dt className="text-small">When</dt>
            <dd className="font-semibold">{work.period}</dd>
          </div>
        </dl>
        {work.link && (
          <p className="mt-8">
            <a href={work.link.href} className="button" rel="noopener">
              {work.link.label}
            </a>
          </p>
        )}
      </PageBand>

      <div className="page py-14 lg:py-20">
        {lead && (
          <div className="mb-14 lg:mb-20">
            <WorkMedia media={lead} preload sizes="(min-width: 1280px) 1184px, 100vw" />
          </div>
        )}

        <div className="grid gap-x-16 gap-y-14 lg:grid-cols-[minmax(0,42rem)_minmax(0,1fr)]">
          <div>
            <section aria-labelledby="problem">
              <h2 id="problem" className="text-h3">
                The problem
              </h2>
              <div className="mt-4 grid gap-4">
                {work.intro.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            </section>

            <section aria-labelledby="built" className="mt-12">
              <h2 id="built" className="text-h3">
                What I built
              </h2>
              <ul className="mt-4 border-b border-line">
                {work.built.map((item) => (
                  <li key={item} className="border-t border-line py-3">
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            {work.outcome && (
              <section aria-labelledby="outcome" className="mt-12">
                <h2 id="outcome" className="text-h3">
                  {work.outcome.heading}
                </h2>
                <p className="mt-4">{work.outcome.text}</p>
              </section>
            )}
          </div>

          <aside className="grid content-start gap-10">
            <section aria-labelledby="parts">
              <h2 id="parts" className="text-lead">
                Parts of the store
              </h2>
              <div className="mt-4">
                <PartMarkers parts={work.parts} />
              </div>
            </section>
            <section aria-labelledby="stack">
              <h2 id="stack" className="text-lead">
                Built with
              </h2>
              <p className="mt-3">{work.stack.join(", ")}</p>
            </section>
          </aside>
        </div>

        {more.map((media) => (
          <div key={media.image} className="mt-14 lg:mt-20">
            <WorkMedia media={media} sizes="(min-width: 1280px) 1184px, 100vw" />
          </div>
        ))}

        <nav aria-label="More work" className="mt-16 flex flex-wrap justify-between gap-x-10 gap-y-3 border-t-2 border-ink pt-6 lg:mt-24">
          <p>
            Next project:{" "}
            <Link href={`/work/${next.slug}`} className="ulink text-accent">
              {next.title}
            </Link>
          </p>
          <Link href="/work" className="ulink">
            All work
          </Link>
        </nav>
      </div>
    </article>
  );
}
