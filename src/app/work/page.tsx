import { JsonLd } from "@/components/json-ld";
import { PageBand } from "@/components/page-band";
import { PartMarkers } from "@/components/part-markers";
import { WorkPreview } from "@/components/work-preview";
import { WORK } from "@/data/work";
import { breadcrumbs, graph, personRef } from "@/lib/schema";
import { SITE, absoluteUrl } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";

const title = "Shopify Plus and React Native Projects";
const description =
  "Case studies by Shreyank Jadiya: the Greenworks Parts Finder, two Greenworks Shopify Plus storefronts, a React Native app, and Umbra’s redesign.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/work" },
  openGraph: { title, description, url: "/work", siteName: SITE.name, locale: SITE.locale, type: "website" },
};

export default function WorkPage() {
  return (
    <>
      <JsonLd
        data={graph(
          {
            "@type": "CollectionPage",
            "@id": `${absoluteUrl("/work")}#page`,
            url: absoluteUrl("/work"),
            name: title,
            description,
            inLanguage: SITE.language,
            author: personRef,
            mainEntity: {
              "@type": "ItemList",
              itemListElement: WORK.map((work, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: work.title,
                url: absoluteUrl(`/work/${work.slug}`),
              })),
            },
          },
          breadcrumbs([{ name: "Work", path: "/work" }]),
        )}
      />
      <PageBand
        title="Stores, apps and the systems behind them"
        lead="Six projects from my roles at Greenworks Tools Canada, Umbra and Village Juicery. Each one explains the problem, what I built, and what it runs on."
      />
      <ul className="page pb-20 pt-6 lg:pb-28">
        {WORK.map((work) => (
          <li
            key={work.slug}
            className="grid items-start gap-x-12 gap-y-6 border-b border-line py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:py-14"
          >
            <WorkPreview
              work={work}
              controls={false}
              sizes="(min-width: 800px) 500px, 100vw"
            />
            <div>
              <h2 className="text-h3">
                <Link href={`/work/${work.slug}`} className="decoration-2 underline-offset-[6px] hover:underline">
                  {work.title}
                </Link>
              </h2>
              <p className="mt-2 text-small text-soft">
                {work.role}, {work.company}. {work.period}.
              </p>
              <p className="mt-4 max-w-prose text-lead">{work.summary}</p>
              <div className="mt-5">
                <PartMarkers parts={work.parts} />
              </div>
              <p className="mt-4 text-small text-soft">
                Built with {work.stack.join(", ")}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
