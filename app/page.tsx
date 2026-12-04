import type { Metadata } from "next";
import Link from "next/link";
import { ALL, COUNTS, DOT, DotRow, EvidenceDots, RATED } from "@/components/evidence-dots";
import { POPULAR, SEARCHES_DATED } from "@/components/popular-data";
import { rating } from "@/components/profile-facts";
import { SITE } from "@/lib/site";
import { STUDIES } from "@/lib/studies";
import { COMMITTEE, LEGAL_REVIEWED } from "@/lib/legal-status";
import { formatDate } from "@/lib/format";
import { PaperLink } from "@/components/paper-link";
import { JsonLd } from "@/components/json-ld";
import { ALL_GRADES } from "@/lib/grades";
import { BENEFITS, KIND_LABEL, KIND_ORDER, kindOf } from "@/lib/product-finder";
import { PRODUCT_FACTS } from "@/lib/product-match";
import { GOALS, goalRatings } from "@/lib/guides";
import { CARD } from "@/components/ui";
import { SearchTrigger } from "@/components/site-search";
import { LATEST_UPDATE, recent, summarise } from "@/lib/updates";

// Title and description come from the layout defaults; this adds the canonical so ?utm= and other
// variants of the homepage are not treated as separate pages.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/** Most-searched entry points (keyword workbook, US search volume); the goal list below covers the rest. */
const QUICK = [
  { href: "/peptides/bpc-157", label: "BPC-157" },
  { href: "/peptides/for-weight-loss", label: "Weight loss & GLP-1" },
  { href: "/peptides/ghk-cu", label: "GHK-Cu" },
  { href: "/peptides/tb-500", label: "TB-500" },
  { href: "/peptides/collagen-peptides", label: "Collagen" },
  { href: "/peptides/legal-status", label: "Legal status" },
];

const BASICS: { q: string; a: React.ReactNode; href: string; more: string }[] = [
  {
    q: "What are peptides?",
    a: "Short chains of amino acids. Long, folded chains are proteins; there is no sharp line between the two, and the word covers everything from insulin to collagen powder.",
    href: "/peptides",
    more: "The full explainer",
  },
  {
    q: "How do they work?",
    a: "Some act as signals on cells. Swallowed ones meet digestion, so whether a peptide does anything by mouth is a question for trials, not for the label.",
    href: "/peptides/how-peptides-work",
    more: "How peptides work",
  },
  {
    q: "Are they safe?",
    a: (
      <>
        It depends on the type. For unapproved injectable peptides, reviews say{" "}
        <PaperLink id="mendias-2026" via="doi">
          rigorous human safety data are scarce
        </PaperLink>{" "}
        and warn about unregulated manufacturing.
      </>
    ),
    href: "/science/topics/safety",
    more: "Safety evidence",
  },
  {
    q: "Are they steroids?",
    a: "No. Anabolic steroids are relatives of testosterone, a different chemical class. Some peptides are still banned in sport, and \u2018not a steroid\u2019 does not mean safe.",
    href: "/peptides/are-peptides-steroids",
    more: "Peptides vs steroids",
  },
];

/** The latest month of updates. */
const LATEST = recent(30);

const FAQ: { q: string; text: string; a: React.ReactNode }[] = [
  {
    q: "Do peptides work?",
    text: "It depends on the peptide and the claim. Oral collagen peptides have consistent but caveated human evidence for skin hydration and elasticity. Most injectable wellness peptides, such as BPC-157, have mostly animal evidence and no controlled human trials found for their popular uses.",
    a: (
      <>
        It depends on the peptide and the claim. Oral collagen peptides have consistent but caveated human evidence for
        skin hydration and elasticity. Most injectable wellness peptides, such as BPC-157, have mostly animal evidence (
        <PaperLink id="tewari-2026" via="doi">Tewari 2026</PaperLink>). See the evidence above.
      </>
    ),
  },
  {
    q: "Is swallowing a peptide different from injecting it?",
    text: "Yes. Swallowed peptides meet digestion, so whether an oral peptide has any effect is a question for trials. Injected peptides skip digestion but carry injection risks and depend on how the product was made.",
    a: (
      <>
        Yes. Swallowed peptides meet digestion, so whether an oral peptide has any effect is a question for trials.
        Injected peptides skip digestion but carry injection risks and depend on how the product was made.{" "}
        <Link href="/peptides/how-peptides-work" className="link">
          How peptides work
        </Link>
      </>
    ),
  },
  {
    q: "Where do the study summaries come from?",
    text: "Each summary is written in our own words from the study's abstract, and its identifiers are checked against PubMed. Each one states what the study cannot show and who paid for it, or that funding is not stated.",
    a: (
      <>
        Each summary is written in our own words from the study&apos;s abstract, and its identifiers are checked against
        PubMed. Each one states what the study cannot show and who paid for it, or that funding is not stated.{" "}
        <Link href="/science/methodology" className="link">
          Methodology
        </Link>
      </>
    ),
  },
  {
    q: "How do I tell whether a peptide claim is solid?",
    text: "Ask whether it was shown in people, animals or cells; whether the study had a comparison group; whether it measured a real outcome or only a marker; and who paid for it.",
    a: (
      <>
        Ask whether it was shown in people, animals or cells; whether the study had a comparison group; whether it
        measured a real outcome or only a marker; and who paid for it. See the checklist above.
      </>
    ),
  },
];

const CHECKLIST: { q: string; why: string }[] = [
  { q: "Was it tested in people?", why: "Results in animals or cells often do not carry over." },
  { q: "Was there a comparison group?", why: "A placebo group shows what happens without the treatment." },
  { q: "Did it measure a real outcome?", why: "A blood marker is not the same as feeling or functioning better." },
  { q: "How big was it, and how long?", why: "A few dozen people over a few weeks can only suggest an effect." },
  { q: "Who paid for it?", why: "Company ties do not make a result wrong, but they should be stated." },
];

function FinderLink({ href, label, n }: { href: string; label: string; n: number }) {
  return (
    <li>
      <Link
        href={href}
        className="flex min-h-11 items-center gap-2 rounded-tile border border-line px-3.5 text-sm hover:border-accent hover:text-accent"
      >
        {label} <span className="tabular-nums text-muted">{n}</span>
      </Link>
    </li>
  );
}

export default function HomePage() {
  const recommended = COMMITTEE.filter((c) => c.result === "Recommended").length;

  return (
    <div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: SITE.name,
          alternateName: SITE.fullName,
          url: SITE.url,
          description: SITE.description,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.text },
          })),
        }}
      />

      {/* First screen: what the site found, search, every goal, the key to the dots and what changed lately */}
      <section className="grid grid-cols-1 items-center gap-x-12 gap-y-4 md:grid-cols-[minmax(0,1fr)_19rem] lg:grid-cols-[minmax(0,1fr)_25rem]">
        <div>
          <h1 className="text-4xl font-bold">{SITE.tagline}</h1>
          <p className="mt-2 max-w-[36rem] text-soft [text-wrap:pretty]">
            We rated {RATED.uses} uses of peptides against the published research. {RATED.consistent} have consistent results in
            human trials.
          </p>
        </div>
        <SearchTrigger variant="hero" />
      </section>
      <p className="mt-2 flex flex-wrap gap-x-5 md:mt-1" data-md-skip>
        {QUICK.map((p) => (
          <Link key={p.href} href={p.href} className="inline-flex min-h-9 items-center text-sm text-accent hover:underline">
            {p.label}
          </Link>
        ))}
      </p>

      <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <section id="evidence" aria-labelledby="evidence-title" className="scroll-mt-6 rounded-card border border-line bg-card p-5 md:col-span-2 lg:col-span-1">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="evidence-title" className="text-lg font-bold">
              Do peptides work? Pick a goal
            </h2>
            <Link href="/peptides/by-goal" className="link shrink-0 text-sm">
              Compare all
            </Link>
          </div>
          <p className="text-sm text-muted">One dot for each use we rated. The stronger the colour, the stronger the human evidence.</p>
          <ul className="mt-2 grid grid-cols-1 gap-x-8 md:grid-cols-2">
            {GOALS.map((g) => (
              <DotRow key={g.id} href={g.guide} name={g.label} ratings={goalRatings(g)} />
            ))}
          </ul>
        </section>
        <section aria-labelledby="all-uses" className="rounded-card border border-line bg-card p-5">
          <h2 id="all-uses" className="text-lg font-bold">
            {RATED.uses} uses, one dot each
          </h2>
          <div className="mt-3 [&>span]:gap-1.5">
            <EvidenceDots ratings={ALL} />
          </div>
          <ul className="mt-3">
            {COUNTS.map((c) => (
              <li key={c.label} className="flex items-center gap-2.5 py-1 text-sm">
                <span aria-hidden className={`${DOT} ${c.dot}`} />
                <span className="flex-1">{c.label}</span>
                <span className="sr-only">: </span>
                <span className="font-semibold tabular-nums">{c.n}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-caption text-muted">
            Nothing gets our top rating: no use has large, independent trials that have been repeated.{" "}
            <Link href="/science/methodology" className="link">
              How ratings are set
            </Link>
          </p>
        </section>
        <section aria-labelledby="popular" className="rounded-card border border-line bg-card p-5">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="popular" className="text-lg font-bold">
              Most searched
            </h2>
            <Link href="/peptides/most-popular-peptides" className="link shrink-0 text-sm">
              See all {POPULAR.length}
            </Link>
          </div>
          <ul className="mt-2 grid grid-cols-1 gap-x-8 lg:grid-cols-2">
            {POPULAR.slice(0, 6).map((e) => (
              <DotRow
                key={e.id}
                href={`/peptides/most-popular-peptides#${e.id}`}
                name={e.name}
                ratings={e.ratings.map(([t, subject]) => rating(t, subject))}
              />
            ))}
          </ul>
          <p className="mt-2 text-caption text-muted">Popular does not mean proven. US searches, {formatDate(SEARCHES_DATED)}.</p>
        </section>
        <section aria-labelledby="this-week" className="rounded-card border border-line bg-card p-5 md:col-span-2 lg:col-span-1">
          <h2 id="this-week" className="text-lg font-bold">
            Latest updates
          </h2>
          <p className="mt-1 text-sm text-soft">
            Month to {formatDate(LATEST_UPDATE)}: {summarise(LATEST)}.{" "}
            <Link href="/whats-new" className="link">
              See what&rsquo;s new
            </Link>
          </p>
        </section>
      </div>
      <p className="mt-4 max-w-[46rem] px-1 text-sm text-muted">{SITE.disclosure}</p>

      {/* Products: each benefit opens the finder with it picked */}
      <section id="products" className={`${CARD} mt-12 scroll-mt-6`}>
        <h2 className="text-2xl font-bold">Looking for a product?</h2>
        <div className="mt-2 grid grid-cols-1 gap-x-12 gap-y-6 md:grid-cols-2">
          <div>
            <p className="text-soft [text-wrap:pretty]">
              We graded {ALL_GRADES.length} over-the-counter peptide and collagen products on their lab reports, labels and
              claims, and matched each claim to the human evidence for its ingredient.
            </p>
            <p className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link href="/products" className="inline-flex min-h-11 items-center rounded-tile bg-accent px-5 font-medium text-on-accent hover:opacity-90">
                Open the product finder
              </Link>
              <Link href="/grading-rubric" className="link-solo">
                How we grade products
              </Link>
            </p>
            <p className="mt-5 max-w-prose text-sm text-muted [text-wrap:pretty]">
              A listing is not a recommendation, and no trial has compared these brands with each other. We take no payment or
              affiliate commission from any brand. The products include Pürblack&rsquo;s, graded by the same rules.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold">By benefit</h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {BENEFITS.map((b) => (
                <FinderLink
                  key={b.id}
                  href={`/products?benefit=${b.id}`}
                  label={b.label}
                  n={ALL_GRADES.filter((g) => b.areas.some((a) => g.claimAreas.includes(a))).length}
                />
              ))}
            </ul>
            <h3 className="mt-5 text-sm font-semibold">By type</h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {KIND_ORDER.map((k) => (
                <FinderLink
                  key={k}
                  href={`/products?type=${k}`}
                  label={KIND_LABEL[k]}
                  n={ALL_GRADES.filter((g) => kindOf(PRODUCT_FACTS[g.id]) === k).length}
                />
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="basics" className="mt-14 scroll-mt-6">
        <h2 className="text-2xl font-bold">New to peptides?</h2>
        <ul className="mt-5 grid grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
          {BASICS.map((b) => (
            <li key={b.href} className="flex flex-col">
              <h3 className="text-lg font-bold">{b.q}</h3>
              <p className="mt-1 text-sm text-soft [text-wrap:pretty]">{b.a}</p>
              <p className="mt-auto pt-2">
                <Link href={b.href} className="link-solo">
                  {b.more}
                </Link>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-6">
        <section id="legal" aria-labelledby="legal-title" className={`${CARD} scroll-mt-6`}>
          <h2 id="legal-title" className="text-2xl font-bold">
            Are peptides legal?
          </h2>
          <p className="mt-3 text-soft [text-wrap:pretty]">
            It depends on the peptide and how it is made and sold. Some are FDA-approved drugs; many popular wellness peptides
            are not approved for any use.
          </p>
          <p className="mt-3 text-soft [text-wrap:pretty]">
            In July 2026 an FDA advisory committee considered seven of them for the compounding bulks list, and according to
            news reports it recommended {recommended}. We found no final FDA action as of {formatDate(LEGAL_REVIEWED)}.
          </p>
          <p className="mt-2">
            <Link href="/peptides/legal-status" className="link-solo">
              Legal status, with sources and dates
            </Link>
          </p>
        </section>

        <section aria-labelledby="questions" className={`${CARD} min-w-0`}>
          <h2 id="questions" className="text-2xl font-bold">
            Common questions
          </h2>
          <div className="mt-5 border-b border-line">
          {FAQ.map((f) => (
            <details key={f.q} className="group border-t border-line">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold leading-snug [&::-webkit-details-marker]:hidden">
                <span>{f.q}</span>
                <svg
                  className="shrink-0 text-muted transition-transform group-open:rotate-180"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </summary>
              <p className="max-w-prose pb-5 text-soft">{f.a}</p>
            </details>
          ))}
          </div>
          <p className="mt-2">
            <Link href="/peptides" className="link-solo">
              More questions, answered
            </Link>
          </p>
        </section>
        </div>

        <section aria-labelledby="judge" className={`${CARD} min-w-0`}>
          <h2 id="judge" className="text-2xl font-bold">
            How to judge a peptide claim
          </h2>
          <ul className="mt-5 border-b border-line">
            {CHECKLIST.map((c) => (
              <li key={c.q} className="border-t border-line py-3">
                <p className="font-semibold leading-snug">{c.q}</p>
                <p className="mt-0.5 text-muted">{c.why}</p>
              </li>
            ))}
          </ul>
          <p className="mt-2">
            <Link href="/science/methodology" className="link-solo">
              Read the methodology
            </Link>
          </p>
        </section>
      </div>

      <p className="mt-16 max-w-prose text-soft">
        All {STUDIES.length} study summaries are{" "}
        <Link href="/data" className="link">
          free to download
        </Link>
        , and mistakes are listed in a{" "}
        <Link href="/corrections" className="link">
          public corrections log
        </Link>
        .{" "}
        <Link href="/about" className="link">
          Who runs this site
        </Link>
      </p>
    </div>
  );
}
