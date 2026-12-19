import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { absoluteUrl, formatDate } from "@/lib/format";
import { PaperLink } from "@/components/paper-link";
import { Byline } from "@/components/byline";
import { JsonLd } from "@/components/json-ld";
import { ShortAnswer } from "@/components/ui";
import { TOPICS, type Level } from "@/lib/topics";
import { RelatedGoals, PageKindLabel } from "@/components/guide-links";
import { RankedCards, RankedTable, type Route } from "@/components/ranked-list";
import { PageContents } from "@/components/page-contents";
import { BandName, ScoringRules, ScoringSheet } from "@/components/product-grades";
import { ProductsForGoal } from "@/components/products-for-goal";
import { ranked, result } from "@/lib/grades";
import { numberWord } from "@/lib/format";

export const metadata: Metadata = {
  title: "Best peptides for skin: ranked by the evidence",
  description:
    "Which peptides have human evidence for skin? Oral collagen, fish-derived collagen, topical cosmetic peptides, copper peptide (GHK-Cu) and KPV, ranked by the studies, plus which peptide serums document what they sell.",
  alternates: { canonical: "/peptides/best-peptides-for-skin" },
};

const REVIEWED = "2026-11-11";
/** The serum answer and table near the top were added. Not a review date. */
const SERUMS_ADDED = "2026-12-18";

type Option = {
  name: string;
  level: Level;
  /** How it is taken, only where the entry makes it plain. */
  routes?: Route[];
  /** Rating text on the skin topic page that this entry mirrors (checked at build time below). */
  topicSubject?: string;
  shows: React.ReactNode;
  notShown: React.ReactNode;
};

const OPTIONS: Option[] = [
  {
    name: "Oral collagen peptides",
    level: "consistent",
    routes: ["oral"],
    topicSubject: "Oral collagen peptides",
    shows: (
      <>
        Two meta-analyses of randomised trials favoured collagen over placebo for skin hydration and elasticity:{" "}
        <PaperLink id="de-miranda-2021" via="doi">
          19 trials with 1,125 people
        </PaperLink>{" "}
        and{" "}
        <PaperLink id="pu-2023" via="pmc">
          26 trials with 1,721 people
        </PaperLink>
        . A 2026 systematic review counted the results trial by trial: hydration improved in 10 of 15 trials, elasticity
        in 10 of 13 and wrinkles in 9 of 10.
      </>
    ),
    notShown: (
      <>
        The later meta-analysis found biases in the trials, and the 2026 review rated most of its 25 trials at{" "}
        <PaperLink id="bassila-2026" via="doi">
          high risk of bias
        </PaperLink>
        . The direction is consistent; the size of the benefit is not known. Details:{" "}
        <Link href="/peptides/collagen-peptides-benefits" className="link">
          collagen peptide benefits
        </Link>
        .
      </>
    ),
  },
  {
    name: "Oral marine (fish-derived) collagen peptides",
    level: "limited",
    routes: ["oral"],
    topicSubject: "Oral marine (fish-derived) collagen peptides",
    shows: (
      <>
        Two randomised, placebo-controlled trials of fish-derived collagen report better wrinkles and elasticity (
        <PaperLink id="evans-2021" via="pmc">
          Evans 2021
        </PaperLink>
        ), and better cellulite, elasticity and hair in{" "}
        <PaperLink id="hwang-2026" via="doi">
          114 women over 24 weeks
        </PaperLink>
        .
      </>
    ),
    notShown: (
      <>
        One trial gives no sample size or dose in its abstract, and several results are changes from baseline or
        self-rated. No trial compares marine with bovine collagen, so neither can be called better. People with fish
        allergy should read the{" "}
        <Link href="/peptides/collagen-peptides-side-effects" className="link">
          side-effects page
        </Link>
        . More:{" "}
        <Link href="/peptides/marine-vs-bovine-collagen" className="link">
          marine vs bovine collagen
        </Link>
        .
      </>
    ),
  },
  {
    name: "Topical cosmetic peptides (argireline, palmitoyl peptides and similar)",
    level: "limited",
    routes: ["topical"],
    topicSubject: "Topical cosmetic peptides (argireline, palmitoyl peptides and similar)",
    shows: (
      <>
        In 60 people, argireline applied around the eyes for 4 weeks was followed by a{" "}
        <PaperLink id="wang-2013" via="doi">
          reduction in roughness measures that placebo did not show
        </PaperLink>
        . A palmitoyl-RGD cream for 12 weeks was followed by lower roughness scores and higher elasticity (
        <PaperLink id="bae-2017" via="doi">
          Bae 2017
        </PaperLink>
        ), and a 24-person trial of two other peptides found{" "}
        <PaperLink id="raikou-2017" via="doi">
          differences between some groups
        </PaperLink>
        . A 2026 meta-analysis of{" "}
        <PaperLink id="nukaly-2026" via="pmc">
          19 trials of oral and topical peptides
        </PaperLink>{" "}
        found a modest wrinkle effect.
      </>
    ),
    notShown: (
      <>
        The trials are small and short, and one gives no sample size. The meta-analysis says its wrinkle benefit was
        largely driven by <em>oral</em> peptides, and its abstract does not report topical products on their own. A
        review notes that argireline is large and water-loving, so{" "}
        <PaperLink id="zdrada-nowak-2025" via="pmc">
          whether it reaches the muscles it targets is uncertain
        </PaperLink>
        . The abstracts do not give the concentration used, so a shop product cannot be matched to a trial.
      </>
    ),
  },
  {
    name: "Topical GHK-Cu (copper peptide)",
    level: "limited",
    routes: ["topical"],
    topicSubject: "Topical GHK-Cu (copper peptide)",
    shows: (
      <>
        One small randomised trial in 13 patients after laser resurfacing found{" "}
        <PaperLink id="miller-2006" via="doi">
          no objective difference
        </PaperLink>{" "}
        in redness, wrinkles or skin quality, though patients using GHK-Cu rated their skin quality higher.
      </>
    ),
    notShown: (
      <>
        A 2025 review calls the absence of clinical studies of GHK-Cu and its palmitoyl form{" "}
        <PaperLink id="mortazavi-2025" via="pmc">
          surprising
        </PaperLink>
        , given how widely they are sold, and says the case rests mostly on cell studies. Cell results do not show that
        a cream delivers enough peptide to skin cells. A{" "}
        <PaperLink id="pickart-2015" via="pmc">
          2015 review
        </PaperLink>{" "}
        is more positive; it is a review, not a trial. We found no study of GHK-Cu injected or swallowed for skin.
      </>
    ),
  },
  {
    name: "KPV (anti-inflammatory tripeptide)",
    level: "preclinical",
    shows: (
      <>
        Laboratory and mouse studies show anti-inflammatory effects, and a 2019 review{" "}
        <PaperLink id="bohm-2019" via="doi">
          proposes
        </PaperLink>{" "}
        it as a candidate for skin wounds.
      </>
    ),
    notShown: (
      <>
        Our PubMed searches found no human trial of KPV. A proposal is not a test. See{" "}
        <Link href="/peptides/kpv" className="link">
          KPV: what the studies show
        </Link>
        .
      </>
    ),
  },
];

const TOPICAL = ranked("topical");
const SCALP = TOPICAL.filter((g) => !g.claimAreas.includes("skin"));
const TOPICAL_DATES = [...new Set(TOPICAL.map((g) => g.checkedOn))].sort();
const gradedOn =
  TOPICAL_DATES.length === 1
    ? formatDate(TOPICAL_DATES[0])
    : `between ${formatDate(TOPICAL_DATES[0])} and ${formatDate(TOPICAL_DATES[TOPICAL_DATES.length - 1])}`;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/**
 * Creams and serums whose page states a concentration for at least one peptide (the amount criterion scored above 0).
 * The FAQ answer below names them; the build fails if the grades and the answer drift apart.
 */
const STATES_CONCENTRATION: Record<string, string> = {
  "niod-cais3": "NIOD Copper Amino Isolate Serum 3 (1% GHK-Cu and 1% GHK)",
  "the-ordinary-multi-peptide-copper": "The Ordinary Multi-Peptide + Copper Peptides 1% (1% copper peptides)",
  "the-ordinary-argireline":
    "The Ordinary Argireline Solution 10% (the 10% is the share of the supplier's argireline solution, not of the peptide itself)",
  "ptr-peptide-skinjection":
    "Peter Thomas Roth Peptide Skinjection (2% to 10% each of four suppliers' peptide solutions, again not the peptides themselves)",
  "medik8-liquid-peptides":
    "Medik8 Liquid Peptides (a “30% complex” of ten peptides, the share of the blend rather than of any one peptide)",
};
{
  const withAmount = TOPICAL.filter((g) => (g.scores.amount.points ?? 0) > 0)
    .map((g) => g.id)
    .sort();
  const named = Object.keys(STATES_CONCENTRATION).sort();
  if (withAmount.join() !== named.join()) {
    throw new Error(
      `best-peptides-for-skin: products stating a concentration are ${withAmount.join(", ")}; the FAQ names ${named.join(", ")}`,
    );
  }
}
const SKIN_PRODUCTS = TOPICAL.filter((g) => g.claimAreas.includes("skin"));
const SKIN_TOPICALS = SKIN_PRODUCTS.length;
/** The same facts as STATES_CONCENTRATION, short enough for the table. */
const CONCENTRATION_SHORT: Record<string, string> = {
  "niod-cais3": "Yes, for two: 1% GHK-Cu and 1% GHK",
  "the-ordinary-multi-peptide-copper": "Yes, for one: 1% copper peptides",
  "the-ordinary-argireline": "Only the supplier’s solution: 10%",
  "ptr-peptide-skinjection": "Only suppliers’ solutions: 2% to 10% each",
  "medik8-liquid-peptides": "Only the blend: 30%",
};
if (Object.keys(CONCENTRATION_SHORT).sort().join() !== Object.keys(STATES_CONCENTRATION).sort().join()) {
  throw new Error("best-peptides-for-skin: CONCENTRATION_SHORT and STATES_CONCENTRATION list different products");
}
// The serum answer says none can rate above "Partly documented" because none publishes a lot report.
for (const g of SKIN_PRODUCTS) {
  if (g.scores["coa-batch"].points) throw new Error(`best-peptides-for-skin: ${g.id} has a lot report; reword the serum answer`);
}
const TOP = SKIN_PRODUCTS[0];
if (result(SKIN_PRODUCTS[1]).total === result(TOP).total) throw new Error("best-peptides-for-skin: the top grade is tied; reword the serum answer");
// The FAQ says no graded skin product cites a published trial of its own formula: every sheet must say "none cited"
// (5) or "unnamed study" (2) on that criterion.
for (const g of TOPICAL) {
  const c = g.scores["cites-real"];
  if (!(c.points === 2 || c.note.startsWith("No study is cited"))) {
    throw new Error(`best-peptides-for-skin: ${g.id} cites a study; reword the "worth buying" answer`);
  }
}

const SERUM_QUESTION = "Which peptide serum is worth buying?";
const SERUM_ANSWER = `Published research cannot pick one. The trials tested peptides, not branded serums, and their abstracts do not give the concentration used, so no product can be matched to a trial. None of the ${numberWord(SKIN_TOPICALS)} skin serums and creams we graded cites a published trial of its own formula.`;

const FAQ: { q: string; a: string }[] = [
  {
    q: "Which peptides have the best clinical evidence for fine lines and wrinkles?",
    a: "Collagen peptides taken by mouth. A 2026 systematic review found fewer wrinkles in 9 of 10 trials that measured them, though it rated most trials at high risk of bias. On the skin, the best-known trial is of argireline: in 60 people, 4 weeks around the eyes was followed by less roughness than placebo. A 2026 meta-analysis of 19 oral and topical peptide trials found a modest wrinkle effect, largely driven by the oral products. The one small trial of copper peptide (GHK-Cu) found no objective difference in wrinkles.",
  },
  {
    q: "Which peptides have the strongest evidence for firmer, more elastic skin?",
    a: "Again collagen peptides by mouth: two meta-analyses of randomised trials found better elasticity than placebo, and the 2026 review counted improved elasticity in 10 of 13 trials. Two trials of fish-derived collagen also report better elasticity. For creams, one trial of a palmitoyl-RGD cream reported higher elasticity after 12 weeks, but its abstract gives no sample size. Firmness claims on serums are not backed by trials of those serums.",
  },
  {
    q: "Copper peptides or other peptides: which is better for lines around the mouth?",
    a: "No trial we found compares them, and none tested lines around the mouth specifically: the argireline trial treated the area around the eyes, and the GHK-Cu trial treated skin after laser resurfacing. We rate both topical cosmetic peptides and topical GHK-Cu as limited human evidence, so neither can be called better.",
  },
  {
    q: "Which peptide serums state their peptide concentration?",
    a: `Of the ${numberWord(TOPICAL.length)} peptide creams and serums we graded, ${numberWord(Object.keys(STATES_CONCENTRATION).length)} give any percentage for their peptides: ${Object.values(STATES_CONCENTRATION).join("; ")}. Only the first two state the concentration of a peptide itself, and even they give it for only some of their peptides. The rest name their peptides in the ingredient list without amounts. A higher concentration has not been shown to work better, because the trials do not report the concentrations they used.`,
  },
  {
    q: "What is the best peptide for skin?",
    a: "Judged by the strength of human evidence, oral collagen peptides rank first: two meta-analyses of randomised trials found better skin hydration and elasticity than placebo. The trials have biases, so how large the benefit is remains uncertain. Topical cosmetic peptides and GHK-Cu have only small trials.",
  },
  {
    q: "Do copper peptides (GHK-Cu) work for skin?",
    a: "The evidence is thin. One small randomised trial of 13 patients after laser resurfacing found no objective difference in redness, wrinkles or skin quality, only higher patient satisfaction. A 2025 review says clinical studies of GHK-Cu are surprisingly absent.",
  },
  {
    q: "Does argireline work like Botox?",
    a: "It is often called a 'botox-like' peptide. A 60-person trial reported less roughness around the eyes after 4 weeks of argireline, but a review says it is uncertain whether the peptide reaches the nerve-muscle junctions it is meant to act on, and that how it might relax muscles when applied to skin is not fully understood.",
  },
  {
    q: "Is a collagen cream the same as swallowing collagen peptides?",
    a: "No. The meta-analyses behind the collagen result tested peptides taken by mouth. A 2026 meta-analysis of oral and topical peptides says the wrinkle benefit was largely driven by oral products and its abstract does not report creams separately.",
  },
  {
    q: "Are there peptides that are better than retinoids or sunscreen?",
    a: "We have not searched for trials that compare peptides with retinoids or sunscreen, so this page cannot say. The rankings here compare peptide options with each other only.",
  },
];

export default function BestPeptidesForSkinPage() {
  const skin = TOPICS.skin;
  // The ratings on this page must match the topic page. A mismatch fails the build instead of publishing a contradiction.
  for (const o of OPTIONS) {
    if (!o.topicSubject) continue;
    const r = skin.ratings.find((x) => x.subject === o.topicSubject);
    if (!r || r.level !== o.level) {
      throw new Error(`best-peptides-for-skin: "${o.name}" does not match its rating on the skin topic page`);
    }
  }

  return (
    <article className="relative mx-auto max-w-3xl md:mx-0">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [{ q: SERUM_QUESTION, a: SERUM_ANSWER }, ...FAQ].map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: SITE.name, item: absoluteUrl("/") },
            { "@type": "ListItem", position: 2, name: "What are peptides?", item: absoluteUrl("/peptides") },
            {
              "@type": "ListItem",
              position: 3,
              name: "Best peptides for skin",
              item: absoluteUrl("/peptides/best-peptides-for-skin"),
            },
          ],
        }}
      />
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/peptides" className="link">
          What are peptides?
        </Link>{" "}
        / Best peptides for skin
      </nav>
      <PageKindLabel path="/peptides/best-peptides-for-skin" />
      <h1 className="mt-2 text-4xl font-bold sm:text-5xl">
        Best peptides for skin, ranked by the evidence
      </h1>
      <Byline path="/peptides/best-peptides-for-skin" modified={SERUMS_ADDED} />
      <p className="mt-2 text-sm text-muted">
        Last reviewed {formatDate(REVIEWED)}. Serum answer added {formatDate(SERUMS_ADDED)}.
      </p>

      <ShortAnswer className="mt-6">
        <p className="max-w-prose text-lg [text-wrap:pretty]">
          Oral collagen peptides have the strongest human evidence of the peptides sold for skin: meta-analyses of
          randomised trials found better hydration and elasticity than placebo, though the trials have biases and the
          size of the benefit is uncertain. Fish-derived collagen, creams with cosmetic peptides such as argireline, and
          copper-peptide (GHK-Cu) products each rest on a handful of trials, most of them small. KPV has only laboratory
          and animal data.
        </p>
      </ShortAnswer>
      <p className="mt-4 max-w-prose">
        Choosing a serum?{" "}
        <a href="#which-serum" className="link font-semibold">
          See what the research can and cannot tell you
        </a>
        , with {numberWord(SKIN_TOPICALS)} products compared.
      </p>

      <RankedTable options={OPTIONS} />

      <PageContents />

      <section className="mt-14">
        <h2 id="which-serum" className="scroll-mt-6 text-3xl font-bold">
          {SERUM_QUESTION}
        </h2>
        <p className="mt-4 max-w-prose text-lg [text-wrap:pretty]">{SERUM_ANSWER}</p>
        <p className="mt-4 max-w-prose text-soft [text-wrap:pretty]">
          What you can compare is how well each product documents itself. {TOP.brand} {TOP.product} scored highest, with{" "}
          {result(TOP).total} out of 100. None publishes a lab report for the lot you buy, so none can rate above
          &ldquo;Partly documented&rdquo;.{" "}
          <strong className="text-fg">
            A grade measures documentation, not results. A higher grade does not mean a serum works better.
          </strong>
        </p>
        <table className="mt-6 w-full border-b border-line text-left">
          <caption className="pb-1 text-left text-sm text-muted">
            {cap(numberWord(SKIN_TOPICALS))} peptide serums and creams for skin, best documented first
          </caption>
          <thead className="text-sm text-muted">
            <tr>
              <th scope="col" className="py-2 pr-4 font-normal">
                Product
              </th>
              <th scope="col" className="hidden w-[36%] py-2 pr-4 font-normal sm:table-cell">
                States how much peptide?
              </th>
              <th scope="col" className="w-[8.5rem] py-2 font-normal">
                Grade, out of 100
              </th>
            </tr>
          </thead>
          <tbody>
            {SKIN_PRODUCTS.map((g) => {
              const stated = CONCENTRATION_SHORT[g.id] ?? "No";
              const r = result(g);
              return (
                <tr key={g.id} className="border-t border-line">
                  <td className="py-3 pr-4 align-top">
                    <a href={`#grade-${g.id}`} className="link font-semibold">
                      {g.brand} {g.product}
                    </a>
                    {/* Small screens: the middle column is hidden, so its answer sits here. Skipped in markdown. */}
                    <span className="mt-1 block text-sm text-muted sm:hidden" data-md-skip>
                      States how much peptide? {stated}
                    </span>
                  </td>
                  <td className="hidden py-3 pr-4 align-top text-sm text-soft sm:table-cell">{stated}</td>
                  <td className="py-3 align-top">
                    <span className="font-bold tabular-nums">{r.total}</span>
                    <span className="sr-only">: </span>
                    <span className="block">
                      <BandName band={r.band} />
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="mt-3 max-w-prose text-sm text-muted [text-wrap:pretty]">
          Product pages checked {gradedOn}. Each name links to its scoring sheet, with a source for every point. A higher
          concentration has not been shown to work better, because the trials do not report the concentrations they used.
        </p>
      </section>

      <section className="mt-14">
        <h2 id="how-this-ranking-works" className="scroll-mt-6 text-3xl font-bold">
          How this ranking works
        </h2>
        <p className="mt-4 max-w-prose text-soft [text-wrap:pretty]">
          The list is ordered by how strong the human evidence is, using the same ratings as our{" "}
          <Link href="/science/topics/skin" className="link">
            skin evidence page
          </Link>
          . It does not measure how big a benefit is, how safe something is, or whether one option beats another,
          because the studies do not compare them. Options in the same rating are ordered by the number and size of
          controlled trials, which is our judgement, so read the ties as ties. It ranks types of peptide, not products.
          For the brand side, see{" "}
          <Link href="/peptides/best-collagen-peptides" className="link">
            which collagen brands publish batch test results
          </Link>
          . Nobody paid for a place on this page, and there are no affiliate links.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-bold">The ranking in detail</h2>
        <RankedCards options={OPTIONS} />
        <p className="mt-5 max-w-prose text-sm text-muted">
          Not ranked: injectable peptides such as BPC-157 and TB-500. We have summarised no skin study of them, which is
          a gap in our coverage, not a finding. Hair, nails and acne are not covered either.
        </p>
      </section>

      <section id="grades" className="mt-14 scroll-mt-6">
        <h2 className="text-3xl font-bold">Topical peptide products: scoring sheets</h2>
        <p className="mt-4 max-w-prose text-soft [text-wrap:pretty]">
          {cap(numberWord(TOPICAL.length))} peptide creams and serums
          {SCALP.length > 0 && (
            <>
              , {numberWord(SKIN_TOPICALS)} for skin and {numberWord(SCALP.length)} for the scalp,
            </>
          )}{" "}
          graded {gradedOn} with the same rubric as supplements. Some criteria were written for capsules and powders;
          the notes under &ldquo;How partial points were given&rdquo; say how we applied them to creams and serums (for
          example, concentration in place of amount per serving). None of these brands publishes a lot report, so none
          can rate above &ldquo;Partly documented&rdquo;. A grade is about what can be checked, not whether a product
          works.
        </p>
        <ScoringRules />
        <div className="mt-6 border-b border-line">
          {TOPICAL.map((g) => (
            <ScoringSheet key={g.id} g={g} />
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-bold">If you are choosing</h2>
        <ul className="mt-4 max-w-prose list-disc space-y-2 pl-6 text-soft">
          <li>
            <strong className="text-fg">A collagen supplement:</strong> the trials tested peptides by mouth, and the
            abstracts give no consistent dose. We do not recommend one. Look for a lot-specific lab report; our{" "}
            <Link href="/peptides/how-to-read-a-peptide-coa" className="link">
              COA guide
            </Link>{" "}
            explains how to read one.
          </li>
          <li>
            <strong className="text-fg">A cream or serum:</strong> the abstracts do not give the peptide concentration,
            so a product cannot be matched to a trial, and the best evidence for peptides on skin is not for creams.
          </li>
          <li>
            <strong className="text-fg">Fish allergy:</strong> be careful with any fish-derived collagen; a case report
            describes{" "}
            <PaperLink id="ueno-2020" via="pmc">
              anaphylaxis in a child with fish allergy
            </PaperLink>
            .
          </li>
          <li>
            <strong className="text-fg">Injected or &ldquo;research&rdquo; peptides for skin:</strong> we found no human
            skin evidence for them, and the{" "}
            <Link href="/peptides/legal-status" className="link">
              legal picture
            </Link>{" "}
            for unapproved compounds is changing.
          </li>
        </ul>
        <p className="mt-5 max-w-prose text-sm text-muted">
          These studies compare a peptide with a placebo or no peptide. We did not search for trials against sunscreen,
          retinoids or other established skin treatments, so this page cannot tell you how peptides compare with them.
        </p>
      </section>

      <ProductsForGoal areas={["skin"]} title="Products for skin" label="the skin" />

      <section className="mt-14">
        <h2 className="text-3xl font-bold">Common questions</h2>
        <div className="mt-5 space-y-6">
          {FAQ.map((f) => (
            <div key={f.q}>
              <h3 className="font-semibold">{f.q}</h3>
              <p className="mt-1 max-w-prose text-muted">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-bold">Keep going</h2>
        <div className="mt-4 grid gap-x-8 sm:grid-cols-3">
          {[
            { href: "/science/topics/skin", label: "Full skin evidence and studies" },
            { href: "/peptides/collagen-peptides-benefits", label: "Collagen peptide benefits" },
            { href: "/peptides/best-collagen-peptides", label: "Collagen brands with batch test results" },
            { href: "/peptides/peptides-for-hair-growth", label: "Peptides for hair growth, ranked" },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="flex min-h-12 items-center border-t border-line py-3 font-medium hover:text-accent"
            >
              {l.label}
            </Link>
          ))}
        </div>
      </section>

      <RelatedGoals path="/peptides/best-peptides-for-skin" />

      <p className="mt-10 text-sm text-muted">
        {SITE.disclaimer} Last reviewed {formatDate(REVIEWED)}.
      </p>
    </article>
  );
}
