import Link from "next/link";
import { FOOTER_LINKS, NAV, SITE } from "@/lib/site";
import { formatDate } from "@/lib/format";
import { ThemeToggle } from "@/components/theme-toggle";
import { MobileMenu } from "@/components/mobile-menu";
import { SearchTrigger, SiteSearch } from "@/components/site-search";

export function SiteHeader() {
  return (
    <header className="border-b border-line bg-card">
      <div className="mx-auto flex max-w-[70rem] items-center justify-between gap-4 px-4 py-2 sm:px-8">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2.5 text-lg font-semibold tracking-tight">
          <svg width="26" height="14" viewBox="0 0 26 14" aria-hidden="true">
            <path d="M4 9.5 13 4.5 22 9.5" stroke="var(--bead-b)" strokeWidth="1.5" fill="none" />
            <circle cx="4" cy="9.5" r="4" fill="var(--bead-a)" />
            <circle cx="13" cy="4.5" r="4" fill="var(--bead-b)" />
            <circle cx="22" cy="9.5" r="4" fill="var(--bead-c)" />
          </svg>
          {SITE.name}
        </Link>
        <div className="flex items-center gap-1">
          <nav aria-label="Main" className="mr-3 hidden gap-5 whitespace-nowrap text-sm text-soft md:flex lg:gap-7">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="inline-flex min-h-11 items-center hover:text-accent">
                {n.label}
              </Link>
            ))}
          </nav>
          <SearchTrigger variant="header" />
          <ThemeToggle />
          <MobileMenu links={NAV} />
          <SiteSearch />
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-line bg-card text-soft">
      <div className="mx-auto max-w-[70rem] space-y-3 px-4 py-10 text-sm sm:px-8">
        <p className="text-base text-fg">
          <strong className="font-semibold">{SITE.name}</strong> is the {SITE.fullName}.
        </p>
        <p className="max-w-3xl">
          <strong className="text-fg">Disclosure.</strong> {SITE.disclosure}
        </p>
        <p className="max-w-3xl">{SITE.disclaimer}</p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 pt-1">
          {FOOTER_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="inline-flex min-h-11 items-center link"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <p className="text-muted">Studies last checked {formatDate(SITE.lastReviewed)}.</p>
      </div>
    </footer>
  );
}
