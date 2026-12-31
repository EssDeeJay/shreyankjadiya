import { JsonLd } from "@/components/json-ld";
import { PageBand } from "@/components/page-band";
import {
  BIO,
  EDUCATION,
  LANGUAGES,
  PRINCIPLES,
  ROLES,
  SKILLS,
} from "@/data/profile";
import { breadcrumbs, graph, personNode, PERSON_ID } from "@/lib/schema";
import { SITE, absoluteUrl } from "@/lib/site";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const title = "About: Experience, Skills and Education";
const description =
  "Shreyank Jadiya went from electrical engineering in India to Shopify Plus development in Toronto. His experience, skills, education and how he works.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/about",
    types: { "text/markdown": absoluteUrl("/profile.md") },
  },
  openGraph: { title, description, url: "/about", siteName: SITE.name, locale: SITE.locale, type: "website" },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={graph(
          {
            "@type": "AboutPage",
            "@id": `${absoluteUrl("/about")}#page`,
            url: absoluteUrl("/about"),
            name: title,
            description,
            inLanguage: SITE.language,
            dateModified: SITE.updated,
            mainEntity: { "@id": PERSON_ID },
          },
          personNode(),
          breadcrumbs([{ name: "About", path: "/about" }]),
        )}
      />
      <PageBand
        title="From electrical engineer to Shopify developer"
        lead="I’m Shreyank Jadiya, a full-stack developer in Toronto. I’ve been building Shopify stores since 2019."
        aside={
          <Image
            src={SITE.image.path}
            alt={`${SITE.name}, smiling outdoors in a cap, glasses and a green plaid jacket`}
            width={SITE.image.width}
            height={SITE.image.height}
            sizes="(min-width: 800px) 440px, 100vw"
            preload
            className="w-full max-w-sm rounded-md"
          />
        }
      />

      <div className="page grid gap-20 py-16 lg:gap-28 lg:py-24">
        <section aria-labelledby="story" className="grid gap-x-14 gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <h2 id="story" className="text-h2">
            The story
          </h2>
          <div className="grid max-w-prose gap-5">
            {BIO.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <p>
              There’s a longer version in{" "}
              <Link href="/blog/shreyank-journey" className="ulink text-accent">
                how I became a Shopify developer
              </Link>
              .
            </p>
            <p>
              Away from the keyboard I follow cricket, take photographs, and
              build things out of wood in the garage. I speak{" "}
              {LANGUAGES.slice(0, -1).join(", ")} and {LANGUAGES.at(-1)}.
            </p>
          </div>
        </section>

        <section aria-labelledby="experience" className="grid gap-x-14 gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <h2 id="experience" className="text-h2">
            Experience
          </h2>
          <ol className="border-b border-line">
            {ROLES.map((role) => (
              <li key={role.company} className="border-t border-line py-6">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                  <h3 className="text-h3">
                    <a href={role.url} className="decoration-2 underline-offset-[6px] hover:underline" rel="noopener">
                      {role.company}
                    </a>
                  </h3>
                  <p className="text-small text-soft">{role.period}</p>
                </div>
                <p className="mt-1 font-semibold">{role.title}</p>
                <p className="text-small text-soft">{role.location}</p>
                <p className="mt-3 max-w-prose">{role.summary}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="how" className="grid gap-x-14 gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <h2 id="how" className="text-h2">
            How I work
          </h2>
          <ul className="grid gap-8">
            {PRINCIPLES.map((item) => (
              <li key={item.title}>
                <h3 className="text-h3">{item.title}</h3>
                <p className="mt-2 max-w-prose">{item.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="skills" className="grid gap-x-14 gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <h2 id="skills" className="text-h2">
            Skills
          </h2>
          <dl className="border-b border-line">
            {SKILLS.map((group) => (
              <div
                key={group.group}
                className="grid gap-x-8 gap-y-1 border-t border-line py-4 sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)]"
              >
                <dt className="font-bold">{group.group}</dt>
                <dd>{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="education" className="grid gap-x-14 gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <h2 id="education" className="text-h2">
            Education
          </h2>
          <ul className="border-b border-line">
            {EDUCATION.map((item) => (
              <li key={item.credential} className="grid gap-x-6 border-t border-line py-4 sm:grid-cols-[minmax(0,1fr)_auto]">
                <div>
                  <h3 className="text-lead">{item.credential}</h3>
                  <p>{item.school}</p>
                </div>
                <p className="text-small text-soft sm:pt-1">{item.period}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
