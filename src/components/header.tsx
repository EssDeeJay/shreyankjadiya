import { ThemeToggle } from "@/components/theme-toggle";
import { SITE } from "@/lib/site";
import Link from "next/link";

const NAV = [
  { href: "/#projects", label: "Projects", phone: true },
  { href: "/#work", label: "Experience", phone: false },
  { href: "/blog", label: "Blog", phone: false },
  { href: "/#contact", label: "Contact", phone: true },
];

export function Header() {
  return (
    <header className="site-header">
      <div className="page flex h-[4.5rem] items-center justify-between gap-2">
        <Link href="/" className="whitespace-nowrap text-[1.125rem] font-semibold tracking-tight">
          {SITE.name}
        </Link>
        <nav aria-label="Main" className="flex items-center">
          <ul className="flex items-center">
            {NAV.map((item) => (
              <li key={item.href} className={item.phone ? "max-[369px]:first:hidden" : "max-sm:hidden"}>
                <Link href={item.href} className="nav-link">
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
