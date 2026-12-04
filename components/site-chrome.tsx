import Link from "next/link";
import { FOOTER_LINKS, NAV, SITE } from "@/lib/site";
import { formatDate } from "@/lib/format";
import { ThemeToggle } from "@/components/theme-toggle";
import { MobileMenu } from "@/components/mobile-menu";
import { SearchTrigger, SiteSearch } from "@/components/site-search";

export function SiteHeader() {
  return (
    <header>
      <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-4 px-4 py-3 sm:px-8">
        <Link href="/" className="inline-flex min-h-11 items-center font-heading text-2xl font-semibold tracking-tight">
          {SITE.name}
        </Link>
        <div className="flex items-center gap-1">
          <nav aria-label="Main" className="mr-3 hidden gap-6 whitespace-nowrap text-sm text-fg md:flex lg:gap-7">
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
    <footer className="mt-24 bg-ink text-ink-fg">
      <div className="mx-auto max-w-[1120px] space-y-3 px-4 py-12 text-sm sm:px-8">
        <p className="font-heading text-xl font-bold text-fg">
          {SITE.name} <span className="font-medium opacity-80">is the {SITE.fullName}.</span>
        </p>
        <p className="max-w-3xl pt-2">
          <strong className="text-fg">Disclosure.</strong> {SITE.disclosure}
        </p>
        <p className="max-w-3xl">{SITE.disclaimer}</p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 pt-1">
          {FOOTER_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="inline-flex min-h-11 items-center text-ink-link underline underline-offset-4 hover:text-fg"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <p className="text-sm opacity-80">Studies last checked {formatDate(SITE.lastReviewed)}.</p>
      </div>
    </footer>
  );
}
