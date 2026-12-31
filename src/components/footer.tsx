import { SITE } from "@/lib/site";

const PROFILES = [
  { href: SITE.social.linkedin, label: "LinkedIn" },
  { href: SITE.social.github, label: "GitHub" },
  { href: SITE.social.x, label: "X" },
];

export function Footer() {
  return (
    <footer id="contact" className="contact">
      <div className="page pb-10 pt-28 lg:pt-44">
        <h2 className="display-xl">Get in touch</h2>
        <p className="mt-6 max-w-[34rem] text-lead text-soft">
          Want to chat or discuss a project? Send me a direct email and I’ll
          respond whenever I can.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a href={`mailto:${SITE.email}`} className="button">
            {SITE.email}
          </a>
          <ul className="flex flex-wrap gap-x-7">
            {PROFILES.map((profile) => (
              <li key={profile.label}>
                <a href={profile.href} rel="me noopener" className="ulink inline-flex min-h-[2.75rem] items-center">
                  {profile.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-28 flex flex-wrap justify-between gap-x-8 border-t border-line pt-6 text-small text-soft lg:mt-40">
          <p className="flex min-h-[2.75rem] items-center">
            © {new Date(SITE.updated).getUTCFullYear()} {SITE.name}, {SITE.locationLabel}
          </p>
          <ul className="flex gap-x-6">
            <li>
              <a href="/profile.md" className="inline-flex min-h-[2.75rem] items-center hover:text-ink">
                Plain-text profile
              </a>
            </li>
            <li>
              <a href="/feed.xml" className="inline-flex min-h-[2.75rem] items-center hover:text-ink">
                RSS
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
