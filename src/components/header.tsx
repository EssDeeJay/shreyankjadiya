import { ThemeToggle } from "@/components/theme-toggle";
import { SITE } from "@/lib/site";
import Link from "next/link";

const NAV = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
];

export function Header() {
  return (
    <header className="band">
      <div className="page flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-4">
        <Link
          href="/"
          className="inline-flex min-h-[2.75rem] items-center gap-3 text-lead font-bold tracking-tight"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-current pt-0.5 text-small font-bold"
          >
            SJ
          </span>
          {SITE.name}
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1 max-sm:-ml-3 max-sm:w-full max-sm:justify-between">
          <ul className="flex items-center">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-[2.75rem] items-center px-3 font-semibold decoration-2 underline-offset-[6px] hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
