"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** The menu entry for a page: the most specific link it sits under, so /science/methodology is not also "Studies". */
export function activeLink(pathname: string, links: { href: string }[]) {
  return links
    .filter((l) => pathname === l.href || pathname.startsWith(`${l.href}/`))
    .sort((a, b) => b.href.length - a.href.length)[0]?.href;
}

/** The main menu on wide screens; the current page is underlined. */
export function NavLinks({ links }: { links: { href: string; label: string }[] }) {
  const active = activeLink(usePathname(), links);
  return (
    <nav aria-label="Main" className="hidden flex-1 gap-5 whitespace-nowrap text-sm font-medium nav:flex lg:gap-6 xl:gap-7 xl:text-[0.9375rem]">
      {links.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          aria-current={l.href === active ? "page" : undefined}
          className={`inline-flex min-h-11 items-center border-y-2 border-transparent hover:text-accent ${
            l.href === active ? "border-b-accent text-fg" : "text-soft"
          }`}
        >
          {l.label}
        </Link>
      ))}
    </nav>
  );
}
