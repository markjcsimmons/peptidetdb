import Link from "next/link";
import { FOOTER_LINKS, NAV, SITE } from "@/lib/site";
import { STUDIES } from "@/lib/studies";
import { formatDate } from "@/lib/format";
import { ThemeToggle } from "@/components/theme-toggle";
import { MobileMenu } from "@/components/mobile-menu";
import { NavLinks } from "@/components/nav-links";
import { SearchTrigger, SiteSearch } from "@/components/site-search";

/** Who runs the site is always in this list, because the first claim says nothing about the operator's employer. */
const TRUST = [
  { href: "/about", label: "No payment or affiliate commission from any brand", from: "hidden nav:block" },
  { href: "/data", label: `${STUDIES.length} study summaries, free to download`, from: "hidden xl:block" },
  { href: "/corrections", label: "Public corrections log" },
  { href: "/about", label: "Who runs this site" },
];

function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5 text-xl font-extrabold tracking-[-0.02em]">
      <span aria-hidden className="flex gap-[3px]">
        <span className="h-2.5 w-2.5 rounded-full bg-tier-1" />
        <span className="h-2.5 w-2.5 rounded-full bg-tier-2" />
        <span className="h-2.5 w-2.5 rounded-full bg-tier-3" />
      </span>
      {SITE.name}
    </span>
  );
}

export function SiteHeader() {
  return (
    <header>
      <ul className="flex flex-wrap justify-center gap-x-7 bg-band px-4 font-mono text-xs font-medium text-band-soft">
        {TRUST.map((t) => (
          <li key={t.label} className={t.from}>
            <Link href={t.href} className="inline-flex min-h-9 items-center underline-offset-4 hover:underline max-md:min-h-11">
              {t.label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="border-b border-line bg-card">
        <div className="mx-auto flex min-h-16 max-w-page items-center justify-between gap-4 px-4 sm:px-8 lg:gap-8">
          <Link href="/" className="inline-flex min-h-11 items-center">
            <Logo />
          </Link>
          <NavLinks links={NAV} />
          <div className="flex items-center gap-2">
            <SearchTrigger />
            <ThemeToggle />
            <MobileMenu links={NAV} />
            <SiteSearch />
          </div>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line bg-card text-soft">
      <div className="mx-auto grid max-w-page grid-cols-1 gap-x-16 gap-y-10 px-4 py-12 text-sm sm:px-8 lg:grid-cols-[minmax(0,1fr)_auto]">
        <div className="max-w-2xl space-y-4">
          <p className="text-fg">
            <Logo /> <span className="mt-2 block text-soft">The {SITE.fullName}.</span>
          </p>
          <div className="rounded-card border border-line bg-bg p-5">
            <p className="font-bold text-fg">Who runs this site</p>
            <p className="mt-1.5">{SITE.disclosure}</p>
            <Link href="/about" className="link-solo -mb-2.5 font-semibold">
              Full disclosure
            </Link>
          </div>
          <p>{SITE.disclaimer}</p>
          <p className="text-muted">Studies last checked {formatDate(SITE.lastReviewed)}.</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 content-start gap-x-12">
          {FOOTER_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="inline-flex min-h-11 items-center hover:text-accent hover:underline">
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
