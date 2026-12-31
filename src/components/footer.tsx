import { StoreDiagram } from "@/components/store-diagram";
import { SITE } from "@/lib/site";
import Link from "next/link";

const PROFILES = [
  { href: SITE.social.linkedin, label: "LinkedIn" },
  { href: SITE.social.github, label: "GitHub" },
  { href: SITE.social.x, label: "X" },
];

export function Footer() {
  return (
    <footer
      id="contact"
      className="overflow-hidden"
      style={{ background: "var(--flood)", color: "var(--on-flood)" }}
    >
      <div className="page grid items-center gap-10 pb-10 pt-16 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:pt-24">
        <div>
          <h2 className="text-h2">Working on a store?</h2>
          <p className="mt-4 max-w-prose text-lead">
            Tell me what it needs to do. I’m always happy to talk about Shopify,
            mobile apps and awkward integrations.
          </p>
          <p className="mt-8">
            <a
              href={`mailto:${SITE.email}`}
              className="ulink break-all text-h3"
            >
              {SITE.email}
            </a>
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-7">
            {PROFILES.map((profile) => (
              <li key={profile.label}>
                <a
                  href={profile.href}
                  rel="me noopener"
                  className="ulink inline-flex min-h-[2.75rem] items-center"
                >
                  {profile.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="diagram diagram-closing mx-auto w-full max-w-md max-md:hidden">
          <div className="-mb-[30%] [&_.callout]:hidden">
            <StoreDiagram labels={false} />
          </div>
        </div>
      </div>
      <div className="page flex flex-wrap items-center justify-between gap-x-8 gap-y-1 border-t border-white/30 py-6 text-small">
        <p>
          © {new Date(SITE.updated).getUTCFullYear()} {SITE.name}, {SITE.locationLabel}
        </p>
        <ul className="flex flex-wrap gap-x-6">
          {[
            { href: "/work", label: "Work" },
            { href: "/about", label: "About" },
            { href: "/blog", label: "Blog" },
          ].map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="inline-flex min-h-[2.75rem] items-center hover:underline">
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <a href="/profile.md" className="inline-flex min-h-[2.75rem] items-center hover:underline">
              Plain-text profile
            </a>
          </li>
          <li>
            <a href="/feed.xml" className="inline-flex min-h-[2.75rem] items-center hover:underline">
              RSS
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
