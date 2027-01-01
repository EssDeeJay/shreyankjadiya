import { SITE } from "@/lib/site";
import { Mail, Phone } from "lucide-react";

const PROFILES = [
  { href: SITE.social.linkedin, label: "LinkedIn" },
  { href: SITE.social.github, label: "GitHub" },
  { href: SITE.social.x, label: "X" },
];

export function Footer() {
  return (
    <footer id="contact" className="contact">
      <div className="page pb-10 pt-28 lg:pt-44">
        <h2 className="display-xl">Let’s talk</h2>
        <p className="mt-6 max-w-[34rem] text-lead text-soft">
          Have systems that should be talking to each other, or a job nobody
          should be doing by hand? Call me or send an email.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={SITE.phone.href} className="button">
            <Phone size={19} aria-hidden="true" className="mr-2.5" />
            <span className="sr-only">Call </span>
            {SITE.phone.label}
          </a>
          <a href={`mailto:${SITE.email}`} className="button button-quiet max-[369px]:px-4 max-[369px]:text-small">
            <Mail size={19} aria-hidden="true" className="mr-2.5 shrink-0 max-[369px]:hidden" />
            <span className="sr-only">Email </span>
            {SITE.email}
          </a>
        </div>
        <ul className="mt-8 flex flex-wrap gap-x-7">
          {PROFILES.map((profile) => (
            <li key={profile.label}>
              <a href={profile.href} rel="me noopener" className="ulink inline-flex min-h-[2.75rem] items-center">
                {profile.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-24 border-t border-line pt-7 text-small text-soft lg:mt-32">
          © {new Date(SITE.updated).getUTCFullYear()} {SITE.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
