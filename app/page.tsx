import type { Metadata } from "next";
import Link from "next/link";
import { ALL, COUNTS, EvidenceDot, EvidenceDots, RATED } from "@/components/evidence-dots";
import { GoalGrid } from "@/components/goal-grid";
import { POPULAR, SEARCHES_DATED } from "@/components/popular-data";
import { rating } from "@/components/profile-facts";
import { LEVEL_HINT } from "@/lib/topics";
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
import { CautionPill, Eyebrow } from "@/components/ui";
import { HeroSearch } from "@/components/site-search";
import { LATEST_UPDATE, recent, tally } from "@/lib/updates";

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

/** Counts of a page's or goal's rated uses, for "x of y". */
function score(ratings: { level: string }[]) {
  const rated = ratings.filter((r) => r.level !== "unassessed");
  return { good: rated.filter((r) => r.level === "consistent").length, total: rated.length };
}

const SECTION = "mt-16 scroll-mt-6 md:mt-20";
const PANEL = "min-w-0 rounded-panel border border-line bg-card p-5 sm:p-8";
/** Two columns that stack when there is no room for both, at any text size. */
const TWO = "grid grid-cols-[repeat(auto-fit,minmax(min(25rem,100%),1fr))]";

export default function HomePage() {
  const recommended = COMMITTEE.filter((c) => c.result === "Recommended").length;
  const [before, after] = SITE.tagline.split("actually");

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

      {/* First screen: the question, search, and what the ratings add up to */}
      <section className={`band -mt-8 border-b border-line bg-card sm:-mt-10`}>
        <div className={`${TWO} items-center gap-x-14 gap-y-10 py-10 lg:py-14`}>
          <div>
            <Eyebrow>Evidence ratings · Site updated {formatDate(LATEST_UPDATE)}</Eyebrow>
            <h1 className="mt-4 text-display font-bold">
              {before}
              <span className="text-accent">actually</span>
              {after}
            </h1>
            <p className="mb-6 mt-4 max-w-[34ch] text-xl text-soft [text-wrap:pretty]">
              We rated {RATED.uses} uses of peptides against the published research.
            </p>
            <HeroSearch />
            <p className="mt-6 flex flex-wrap items-center gap-2 text-sm" data-md-skip>
              <span className="mr-1 text-muted">Popular:</span>
              {QUICK.map((p) => (
                <Link
                  key={p.href}
                  href={p.href}
                  className="inline-flex min-h-9 items-center rounded-full border border-line bg-bg px-3.5 font-medium text-soft hover:border-accent hover:text-accent max-md:min-h-11"
                >
                  {p.label}
                </Link>
              ))}
            </p>
          </div>
          <div className="rounded-panel border border-line bg-bg p-5 sm:p-7">
            <p className="flex items-end gap-x-4 gap-y-2" style={{ flexWrap: "wrap" }}>
              <span className="whitespace-nowrap">
                <span className="text-stat font-extrabold tracking-[-0.05em] text-accent">{RATED.consistent}</span>{" "}
                <span className="text-4xl font-bold tracking-[-0.03em] text-muted">/ {RATED.uses}</span>
              </span>{" "}
              <span className="max-w-[16ch] font-semibold leading-snug">uses have consistent results in human trials</span>
            </p>
            <div className="mt-5">
              <EvidenceDots ratings={ALL} size="lg" />
            </div>
            <ul className="mt-5 grid grid-cols-[repeat(auto-fit,minmax(min(13.5rem,100%),1fr))] gap-x-8 gap-y-2 text-sm">
              {COUNTS.map((c) => (
                <li key={c.label} className="flex items-center gap-2.5">
                  <EvidenceDot tier={c} />
                  <span className="flex-1">{c.label}</span>
                  <span className="sr-only">: </span>
                  <span className="font-mono font-semibold">{c.n}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 rounded-tile border border-line bg-card px-4 py-3 text-sm leading-snug text-soft">
              Nothing gets our top rating: no use has large, independent trials that have been repeated.{" "}
              <Link href="/science/methodology" className="link font-semibold">
                How ratings are set
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="dots" className="mt-10">
        <h2 id="dots" className="sr-only">
          How to read the dots
        </h2>
        {/* The 1px gaps over a grey background draw the dividers, however the cells wrap. */}
        <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {COUNTS.map((c) => (
            <li key={c.label} className="bg-card p-5">
              <span className="flex items-center gap-2.5">
                <EvidenceDot tier={c} size="lg" />
                <strong>{c.label}</strong>
              </span>
              <span className="sr-only">: </span>
              <span className="mt-2 block text-sm leading-normal text-muted">{c.levels.map((l) => LEVEL_HINT[l]).join(" ")}</span>
            </li>
          ))}
        </ul>
        <p className="mt-5 max-w-[50rem] text-sm text-muted">{SITE.disclosure}</p>
      </section>

      <section id="evidence" className={SECTION}>
        <GoalGrid
          goals={GOALS.map((g) => ({
            id: g.id,
            href: g.guide,
            name: g.label,
            ...score(goalRatings(g)),
            dots: <EvidenceDots ratings={goalRatings(g)} size="md" />,
          }))}
        >
          <Eyebrow>By goal</Eyebrow>
          <h2 className="mt-2 text-section font-bold">Do peptides work? Pick a goal</h2>
          <p className="mt-2 text-muted">One dot for each use we rated. The stronger the colour, the stronger the human evidence.</p>
        </GoalGrid>
      </section>

      <div className={`${SECTION} grid grid-cols-1 gap-5 md:grid-cols-[minmax(0,1fr)_20rem] lg:grid-cols-[minmax(0,1fr)_24rem]`}>
        <section aria-labelledby="popular" className={PANEL}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <h2 id="popular" className="text-3xl font-bold">
              Most searched
            </h2>
            <Link href="/peptides/most-popular-peptides" className="link-solo text-sm font-semibold">
              See all {POPULAR.length}
            </Link>
          </div>
          <ol className="mt-2">
            {POPULAR.slice(0, 6).map((e, i) => {
              const ratings = e.ratings.map(([t, subject]) => rating(t, subject));
              const { good, total } = score(ratings);
              return (
                <li key={e.id} className="border-t border-line-soft">
                  <Link
                    href={`/peptides/most-popular-peptides#${e.id}`}
                    className="group flex min-h-14 items-center gap-x-4 gap-y-1 py-3"
                    // Inline, because the markdown versions turn the flex-wrap class into a comma list.
                    style={{ flexWrap: "wrap" }}
                  >
                    <span aria-hidden data-md-skip className="w-6 font-mono text-caption text-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 text-lg font-bold group-hover:text-accent">{e.name}</span>
                    <span className="sr-only">: </span>
                    {total > 0 && (
                      <span className="max-sm:order-last max-sm:w-full max-sm:pl-10 sm:w-40">
                        <EvidenceDots ratings={ratings} size="md" />
                      </span>
                    )}
                    <span className="w-24 text-right font-mono text-sm font-semibold">
                      {total ? `${good} of ${total}` : "Not rated"}
                      {total > 0 && <span className="sr-only"> rated uses with consistent human trials</span>}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
          <p className="mt-3 text-sm text-muted">Popular does not mean proven. US searches, {formatDate(SEARCHES_DATED)}.</p>
        </section>
        <section aria-labelledby="updates" className="flex min-w-0 flex-col rounded-panel bg-accent p-5 text-on-accent sm:p-8">
          <Eyebrow className="text-on-accent-soft">Month to {formatDate(LATEST_UPDATE)}</Eyebrow>
          <h2 id="updates" className="mt-2 text-3xl font-bold">
            Latest updates
          </h2>
          <ul className="my-6 grid grid-cols-2 gap-x-4 gap-y-5">
            {tally(LATEST).map((t) => (
              <li key={t.label}>
                <span className="block text-4xl font-extrabold leading-none tracking-[-0.03em]">{t.n}</span>{" "}
                <span className="mt-1.5 block text-sm leading-snug text-on-accent-soft">{t.label}</span>
              </li>
            ))}
          </ul>
          <Link href="/whats-new" className="mt-auto inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
            See what&rsquo;s new
          </Link>
        </section>
      </div>

      {/* Products: each benefit opens the finder with it picked */}
      <section id="products" className={`band border-y border-accent-line bg-accent-soft ${SECTION}`}>
        <div className={`${TWO} gap-x-14 gap-y-8 py-12 lg:py-16`}>
          <div>
            <Eyebrow>Product finder</Eyebrow>
            <h2 className="mt-2 text-section font-bold">{ALL_GRADES.length} over-the-counter products, checked against the evidence</h2>
            <p className="mt-4 max-w-prose text-lg text-soft [text-wrap:pretty]">
              We graded peptide and collagen products on their lab reports, labels and claims, and matched each claim to the human
              evidence for its ingredient.
            </p>
            <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link href="/products" className="inline-flex min-h-[3.25rem] items-center rounded-xl bg-fg px-6 font-semibold text-bg hover:opacity-90">
                Open the product finder
              </Link>
              <Link href="/grading-rubric" className="link-solo font-semibold">
                How we grade products
              </Link>
            </p>
            <p className="mt-6 max-w-prose text-sm text-soft [text-wrap:pretty]">
              A listing is not a recommendation, and no trial has compared these brands with each other. We take no payment or
              affiliate commission from any brand. The products include Pürblack&rsquo;s, graded by the same rules.
            </p>
          </div>
          <div className="self-start rounded-panel border border-accent-line bg-card p-5 sm:p-7">
            <h3 className="text-sm font-bold">Browse by benefit</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {BENEFITS.map((b) => (
                <li key={b.id}>
                  <Link
                    href={`/products?benefit=${b.id}`}
                    className="flex min-h-11 items-center gap-2.5 rounded-tile border border-line px-3.5 text-sm font-medium hover:border-accent hover:text-accent"
                  >
                    {b.label}{" "}
                    <span className="rounded-md bg-accent-soft px-1.5 py-0.5 font-mono text-xs font-semibold text-accent">
                      {ALL_GRADES.filter((g) => b.areas.some((a) => g.claimAreas.includes(a))).length}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="mt-6 text-sm font-bold">Browse by type</h3>
            <ul className="mt-3 grid grid-cols-[repeat(auto-fit,minmax(min(8.5rem,100%),1fr))] gap-2.5">
              {KIND_ORDER.map((k) => (
                <li key={k}>
                  <Link
                    href={`/products?type=${k}`}
                    className="flex h-full flex-col rounded-xl border border-line p-4 hover:border-accent hover:text-accent"
                  >
                    <span className="text-3xl font-extrabold tracking-[-0.02em]">
                      {ALL_GRADES.filter((g) => kindOf(PRODUCT_FACTS[g.id]) === k).length}
                    </span>{" "}
                    <span className="text-sm font-medium leading-snug">{KIND_LABEL[k]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="basics" className={SECTION}>
        <Eyebrow>Start here</Eyebrow>
        <h2 className="mt-2 text-section font-bold">New to peptides?</h2>
        <ul className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(min(14.5rem,100%),1fr))] gap-x-8 border-t-2 border-fg">
          {BASICS.map((b, i) => (
            <li key={b.href} className="flex flex-col pb-3 pt-5">
              <span aria-hidden data-md-skip className="font-mono text-sm font-semibold text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-2xl font-bold">{b.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-soft [text-wrap:pretty]">{b.a}</p>
              <p className="mt-auto pt-2">
                <Link href={b.href} className="link-solo text-sm font-semibold">
                  {b.more}
                </Link>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="judge" className={`band bg-band text-white ${SECTION}`}>
        <div className="py-12 lg:py-16">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
            <h2 id="judge" className="text-section font-bold">
              How to judge a peptide claim
            </h2>
            <Link href="/science/methodology" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
              Read the methodology
            </Link>
          </div>
          <ol className="mt-7 grid grid-cols-[repeat(auto-fit,minmax(min(11.5rem,100%),1fr))] gap-3.5">
            {CHECKLIST.map((c, i) => (
              <li key={c.q} className="rounded-card border border-band-line bg-band-card p-5">
                <span
                  aria-hidden
                  data-md-skip
                  className="grid h-9 w-9 place-items-center rounded-full bg-band-accent font-mono text-sm font-semibold text-band"
                >
                  {i + 1}
                </span>
                <h3 className="mt-3 text-lg font-bold leading-snug">{c.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-band-soft">{c.why}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className={`${TWO} gap-5 ${SECTION}`}>
        <section id="legal" aria-labelledby="legal-title" className={`${PANEL} flex scroll-mt-6 flex-col`}>
          <p>
            <CautionPill>Status checked {formatDate(LEGAL_REVIEWED)}</CautionPill>
          </p>
          <h2 id="legal-title" className="mt-4 text-3xl font-bold">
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
          <p className="mt-auto pt-3">
            <Link href="/peptides/legal-status" className="link-solo font-semibold">
              Legal status, with sources and dates
            </Link>
          </p>
        </section>

        <section aria-labelledby="questions" className={PANEL}>
          <h2 id="questions" className="text-3xl font-bold">
            Common questions
          </h2>
          <div className="mt-4 border-b border-line-soft">
            {FAQ.map((f) => (
              <details key={f.q} className="group border-t border-line-soft">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold leading-snug hover:text-accent [&::-webkit-details-marker]:hidden">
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
            <Link href="/peptides" className="link-solo font-semibold">
              More questions, answered
            </Link>
          </p>
        </section>
      </div>

      <p className="mt-10 max-w-prose text-sm text-muted">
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
