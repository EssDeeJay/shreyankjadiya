import { ThemeToggle } from "@/components/theme-toggle";
import { SITE } from "@/lib/site";
import Link from "next/link";

const NAV = [
  { href: "/#work", label: "Work", small: false },
  { href: "/#projects", label: "Projects", small: true },
  { href: "/blog", label: "Blog", small: true },
  { href: "/#contact", label: "Contact", small: true },
];

export function Header() {
  return (
    <header className="site-header">
      <div className="page flex h-[4.5rem] items-center justify-between gap-4">
        <Link href="/" className="whitespace-nowrap text-[1.125rem] font-semibold tracking-tight">
          {SITE.name}
        </Link>
        <nav aria-label="Main" className="flex items-center">
          <ul className="flex items-center">
            {NAV.map((item) => (
              <li key={item.href} className={item.small ? "max-[460px]:last:hidden" : "max-sm:hidden"}>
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
