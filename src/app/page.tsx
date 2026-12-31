import { JsonLd } from "@/components/json-ld";
import { PartMarkers } from "@/components/part-markers";
import { StoreDiagram } from "@/components/store-diagram";
import { StoreExplorer } from "@/components/store-explorer";
import { WorkPreview } from "@/components/work-preview";
import { getBlogPosts } from "@/data/blog";
import { PARTS } from "@/data/parts";
import { BIO, BUILDS, FAQ, INTRO, ROLES } from "@/data/profile";
import { WORK, type Work } from "@/data/work";
import { formatDate } from "@/lib/format";
import { PERSON_ID, WEBSITE_ID, graph, personNode, websiteNode } from "@/lib/schema";
import { SITE, absoluteUrl } from "@/lib/site";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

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
  {
    "@type": "FAQPage",
    "@id": `${SITE.url}/#questions`,
    mainEntity: FAQ.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  },
);

function PartsList() {
  return (
    <section aria-labelledby="parts" className="page pb-16 lg:pb-24">
      <h2 id="parts" className="text-h3">
        Parts list
      </h2>
      <ol className="mt-5 border-b-2 border-current">
        {PARTS.map((part) => {
          const used = WORK.filter((work) => work.parts.includes(part.id));
          return (
            <li
              key={part.id}
              data-part={part.id}
              className="parts-row grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-3 gap-y-1 border-t-2 border-current py-4 md:grid-cols-[2.75rem_minmax(0,15rem)_minmax(0,1.3fr)_minmax(0,1fr)] md:gap-x-6"
            >
              <span className="marker md:ml-1" aria-hidden="true">
                {part.id}
              </span>
              <h3 className="self-center text-lead md:self-start md:pt-0.5">{part.name}</h3>
              <p className="col-start-2 max-w-prose md:col-start-3 md:pt-0.5">
                {part.summary}
              </p>
              <ul className="col-start-2 flex flex-col items-start md:col-start-4">
                {used.map((work) => (
                  <li key={work.slug}>
                    <Link href={`/work/${work.slug}`} className="ulink inline-block py-1 text-small">
                      {work.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function WorkEntry({ work, large = false }: { work: Work; large?: boolean }) {
  return (
    <article
      className={
        large
          ? "grid items-start gap-x-10 gap-y-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]"
          : "grid content-start gap-y-5"
      }
    >
      <WorkPreview
        work={work}
        sizes={large ? "(min-width: 1080px) 780px, 100vw" : "(min-width: 800px) 600px, 100vw"}
      />
      <div>
        <h3 className="text-h3">
          <Link href={`/work/${work.slug}`} className="decoration-2 underline-offset-[6px] hover:underline">
            {work.title}
          </Link>
        </h3>
        <p className="mt-1 text-small text-soft">{work.period}</p>
        <p className="mt-3 max-w-prose">{work.summary}</p>
        <div className="mt-5">
          <PartMarkers parts={work.parts} />
        </div>
        <p className="mt-5">
          <Link
            href={`/work/${work.slug}`}
            className="ulink inline-flex min-h-[2.75rem] items-center text-accent"
            aria-label={`Read how I built it: ${work.title}`}
          >
            Read how I built it
          </Link>
        </p>
      </div>
    </article>
  );
}

export default async function HomePage() {
  const posts = await getBlogPosts();
  const [first, ...rest] = WORK.slice(0, 5);

  return (
    <>
      <JsonLd data={schema} />

      <div className="band">
        <StoreExplorer
          intro={
            <>
              <h1 className="text-h1">
                {SITE.name} builds Shopify stores, and every part behind them
              </h1>
              <p className="mt-6 max-w-[36rem] text-lead">{INTRO}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/work" className="button">
                  See the work
                </Link>
                <a href="#contact" className="button button-quiet">
                  Get in touch
                </a>
              </div>
            </>
          }
          diagram={<StoreDiagram />}
          list={<PartsList />}
        />
      </div>

      <section aria-labelledby="work" className="page py-20 lg:py-28">
        <h2 id="work" className="max-w-[18ch] text-h2">
          Six projects at three companies
        </h2>
        <p className="mt-5 max-w-prose text-lead text-soft">
          Projects from my roles at Greenworks Tools Canada, Umbra and Village
          Juicery. The numbers match the parts list above.
        </p>
        <div className="mt-12 lg:mt-16">
          <WorkEntry work={first} large />
        </div>
        <div className="mt-16 grid gap-x-10 gap-y-16 md:grid-cols-2 lg:mt-20">
          {rest.map((work) => (
            <WorkEntry key={work.slug} work={work} />
          ))}
        </div>
        <p className="mt-14">
          <Link href="/work" className="button">
            See all six projects
          </Link>
        </p>
      </section>

      <section aria-labelledby="about" className="bg-wash">
        <div className="page grid gap-x-14 gap-y-10 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:py-28">
          <Image
            src={SITE.image.path}
            alt={`${SITE.name}, smiling outdoors in a cap, glasses and a green plaid jacket`}
            width={SITE.image.width}
            height={SITE.image.height}
            sizes="(min-width: 1080px) 520px, 100vw"
            className="w-full max-w-lg rounded-md"
          />
          <div>
            <h2 id="about" className="max-w-[16ch] text-h2">
              From circuits to storefronts
            </h2>
            <div className="mt-6 grid max-w-prose gap-4">
              {BIO.slice(0, 2).map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            <ol className="mt-8 border-b border-line">
              {ROLES.map((role) => (
                <li
                  key={role.company}
                  className="grid gap-x-6 border-t border-line py-4 sm:grid-cols-[minmax(0,1fr)_auto]"
                >
                  <p className="font-semibold">
                    {role.title}, {role.company}
                  </p>
                  <p className="text-small text-soft sm:pt-0.5">{role.period}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6">
              <Link href="/about" className="ulink inline-flex min-h-[2.75rem] items-center text-accent">
                More about me
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="builds" className="page py-20 lg:py-28">
        <h2 id="builds" className="max-w-[18ch] text-h2">
          What I build on my own time
        </h2>
        <ul className="mt-10 border-b border-line">
          {BUILDS.map((build) => (
            <li
              key={build.title}
              className="grid gap-x-8 gap-y-1 border-t border-line py-5 md:grid-cols-[minmax(0,17rem)_minmax(0,1fr)_minmax(0,11rem)]"
            >
              <h3 className="text-lead">
                {build.href ? (
                  <a href={build.href} className="ulink" rel="noopener">
                    {build.title}
                  </a>
                ) : (
                  build.title
                )}
              </h3>
              <p className="max-w-prose">{build.text}</p>
              <p className="text-small text-soft md:pt-0.5 md:text-right">
                {build.status}
                {/^\d/.test(build.year) && `, ${build.year}`}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="writing" className="page pb-20 lg:pb-28">
        <h2 id="writing" className="text-h2">
          Writing
        </h2>
        <ul className="mt-8 grid gap-x-10 gap-y-10 md:grid-cols-2">
          {posts.slice(0, 4).map((post) => (
            <li key={post.slug}>
              <h3 className="text-h3">
                <Link href={`/blog/${post.slug}`} className="decoration-2 underline-offset-[6px] hover:underline">
                  {post.title}
                </Link>
              </h3>
              <p className="mt-3 max-w-prose">{post.summary}</p>
              <p className="mt-3 text-small text-soft">
                <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>, {post.minutes} min read
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="questions" className="bg-wash">
        <div className="page grid gap-x-14 gap-y-8 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)] lg:py-28">
          <h2 id="questions" className="text-h2">
            Quick answers
          </h2>
          <dl className="border-b border-line">
            {FAQ.map((item) => (
              <div key={item.q} className="border-t border-line py-6">
                <dt className="text-lead font-bold">{item.q}</dt>
                <dd className="mt-2 max-w-prose">{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
