import type { Metadata } from "next";
import Link from "next/link";
import { EvidenceGel, GelBands, RATED } from "@/components/evidence-gel";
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
import { SearchTrigger } from "@/components/site-search";
import { LATEST_UPDATE, recent, summarise } from "@/lib/updates";

// Title and description come from the layout defaults; this adds the canonical so ?utm= and other
// variants of the homepage are not treated as separate pages.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/** Most-searched entry points (keyword workbook, US search volume); the gel below covers every goal. */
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

/** The latest week of updates. */
const LATEST = recent(7);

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
    <li className="border-t border-line">
      <Link href={href} className="flex min-h-11 items-center justify-between gap-3 hover:text-accent">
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

      {/* The finding, search and who runs the site */}
      <section className="grid grid-cols-1 items-end gap-x-16 gap-y-7 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <h1 className="text-4xl font-bold leading-[1.07] sm:text-5xl lg:text-6xl [text-wrap:balance]">
          {RATED.consistent} of {RATED.uses} peptide uses have consistent results in human trials
        </h1>
        <div>
          <SearchTrigger variant="hero" />
          <p className="mt-3 flex flex-wrap gap-x-4" data-md-skip>
            {QUICK.map((p) => (
              <Link key={p.href} href={p.href} className="link inline-flex min-h-9 items-center text-sm">
                {p.label}
              </Link>
            ))}
          </p>
        </div>
      </section>

      <section id="evidence" aria-labelledby="evidence-title" className="mt-9 scroll-mt-6">
        <h2 id="evidence-title" className="sr-only">
          Do peptides work? The evidence for each goal
        </h2>
        <EvidenceGel />
        <p className="mt-4 max-w-[44rem] text-sm text-muted">
          Each band is one use we rated. The last column is empty because nothing here has large, independent trials that
          have been repeated.{" "}
          <Link href="/science/methodology" className="link">
            How ratings are set
          </Link>
        </p>
        <p className="mt-3 max-w-[44rem] text-sm text-muted">{SITE.disclosure}</p>
      </section>

      {/* Popularity against evidence */}
      <section aria-labelledby="popular" className="field-band mt-16 py-14">
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[18rem_minmax(0,1fr)]">
          <div>
            <h2 id="popular" className="text-3xl font-bold leading-[1.12] sm:text-4xl">
              Popular does not mean proven
            </h2>
            <p className="mt-4 text-field-soft [text-wrap:pretty]">
              The ten most-searched peptides in the US, with a band for each use we rated. Search figures are estimates from{" "}
              {formatDate(SEARCHES_DATED)}.
            </p>
            <p className="mt-2">
              <Link href="/peptides/most-popular-peptides" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
                See all {POPULAR.length}
              </Link>
            </p>
          </div>
          <div className="gel-wide">
            <div aria-hidden data-md-skip className="gel-row gel-head items-end pb-2 text-caption leading-tight text-field-soft">
              <span />
              <span>No human trials</span>
              <span>Mostly animals</span>
              <span>Limited or mixed</span>
              <span>Consistent</span>
              <span>Large, repeated</span>
            </div>
            <ul>
              {POPULAR.slice(0, 10).map((e) => {
                const rs = e.ratings.map(([t, subject]) => rating(t, subject));
                const good = rs.filter((r) => r.level === "consistent").length;
                return (
                  <li key={e.id} className="border-t border-field-line">
                    <Link href={`/peptides/most-popular-peptides#${e.id}`} className="gel-row min-h-14 py-1.5 hover:bg-field-line">
                      <span className="leading-tight">
                        <span className="block font-semibold">{e.name}</span>
                        <span className="sr-only">: </span>
                        <span className="block text-caption text-field-soft">
                          {e.searches.toLocaleString("en-US")}<span className="max-sm:sr-only"> searches a month</span>
                        </span>
                      </span>
                      {rs.length ? <GelBands ratings={rs} className="bg-field-fg" /> : <span className="col-span-5 text-sm text-field-soft">Not rated</span>}
                      {rs.length ? (
                        <span className="sr-only">
                          . {good} of {rs.length} rated uses {good === 1 ? "has" : "have"} consistent human trials
                        </span>
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Products: each benefit opens the finder with it picked */}
      <section id="products" className="mt-16 grid scroll-mt-6 gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <div>
          <h2 className="text-3xl font-bold leading-[1.12] sm:text-4xl">Looking for a product?</h2>
          <p className="mt-4 text-soft [text-wrap:pretty]">
            We graded {ALL_GRADES.length} over-the-counter peptide and collagen products on their lab reports, labels and
            claims, and matched each claim to the human evidence for its ingredient.
          </p>
          <p className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/products" className="inline-flex min-h-12 items-center rounded-tile bg-accent px-6 font-semibold text-on-accent hover:opacity-90">
              Open the product finder
            </Link>
            <Link href="/grading-rubric" className="link-solo">
              How we grade products
            </Link>
          </p>
          <p className="mt-4 text-sm text-muted [text-wrap:pretty]">
            A listing is not a recommendation, and no trial has compared these brands with each other. We take no payment or
            affiliate commission from any brand. The products include Pürblack&rsquo;s, graded by the same rules.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-x-8">
          <div>
            <h3 className="pb-2 font-semibold">By benefit</h3>
            <ul>
              {BENEFITS.map((b) => (
                <FinderLink
                  key={b.id}
                  href={`/products?benefit=${b.id}`}
                  label={b.label}
                  n={ALL_GRADES.filter((g) => b.areas.some((a) => g.claimAreas.includes(a))).length}
                />
              ))}
            </ul>
          </div>
          <div>
            <h3 className="pb-2 font-semibold">By type</h3>
            <ul>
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

      <section id="basics" className="mt-20 scroll-mt-6">
        <h2 className="text-3xl font-bold leading-[1.12] sm:text-4xl">New to peptides?</h2>
        <ul className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {BASICS.map((b) => (
            <li key={b.href} className="flex flex-col">
              <h3 className="text-xl font-bold leading-tight">{b.q}</h3>
              <p className="mt-2 text-soft [text-wrap:pretty]">{b.a}</p>
              <p className="mt-auto pt-2">
                <Link href={b.href} className="link-solo">
                  {b.more}
                </Link>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-20 grid grid-cols-1 gap-x-16 gap-y-14 lg:grid-cols-2">
        <section aria-labelledby="latest">
          <h2 id="latest" className="text-3xl font-bold leading-[1.12] sm:text-4xl">
            Latest updates
          </h2>
          <p className="mt-3 text-soft">
            Week to {formatDate(LATEST_UPDATE)}: {summarise(LATEST)}.
          </p>
          <ul className="mt-4">
            {LATEST.filter((u) => u.kind === "page" || u.kind === "grade" || u.kind === "study")
              .slice(0, 5)
              .map((u) => (
                <li key={`${u.kind}-${u.href}-${u.title}`} className="truncate border-t border-line py-2">
                  <span className="text-muted">{u.kind === "page" ? "New page" : u.kind === "grade" ? "Graded" : "Study"}:</span>{" "}
                  <Link href={u.href} className="link">
                    {u.title}
                  </Link>
                </li>
              ))}
          </ul>
          <p className="mt-2 flex flex-wrap gap-x-6">
            <Link href="/whats-new" className="link-solo">
              Everything that&rsquo;s new
            </Link>
            <a href="/feed.xml" className="link-solo">
              RSS feed
            </a>
          </p>
        </section>

        <section id="legal" aria-labelledby="legal-title" className="scroll-mt-6">
          <h2 id="legal-title" className="text-3xl font-bold leading-[1.12] sm:text-4xl">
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

        <section aria-labelledby="questions">
          <h2 id="questions" className="text-3xl font-bold leading-[1.12] sm:text-4xl">
            Common questions
          </h2>
          <div className="mt-5 border-b border-line">
          {FAQ.map((f) => (
            <details key={f.q} className="group border-t border-line">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-semibold leading-snug [&::-webkit-details-marker]:hidden">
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

        <section aria-labelledby="judge">
          <h2 id="judge" className="text-3xl font-bold leading-[1.12] sm:text-4xl">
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
