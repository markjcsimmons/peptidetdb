import type { Metadata } from "next";
import { GRADE_COUNTS } from "@/lib/grades";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { STUDIES } from "@/lib/studies";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "About PeptideTDB",
  description:
    "What PeptideTDB is, who runs it, how it is funded, and what it does and does not do.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl md:mx-0 space-y-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">About {SITE.name}</h1>
        <p className="mt-3 max-w-prose text-lg text-muted">
          {SITE.name} is the {SITE.fullName}. {SITE.description}
        </p>
      </header>

      <section>
        <h2 className="text-xl font-semibold">Who runs it, and who pays</h2>
        <p className="mt-3 max-w-prose">{SITE.disclosure}</p>
        <p className="mt-3 max-w-prose">
          That connection matters when you read anything here that touches a supplement brand, so it is stated
          openly, on every page footer and wherever a Pürblack product is named. The person who runs it is Mark Simmons.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">Why it exists</h2>
        <p className="mt-3 max-w-prose">
          Peptides are sold with many claims, and the studies behind them are hard to find and easy to misread. This
          site puts the studies in plain language, with their limits and who paid for them, so that you can check a
          claim before you act on it.
        </p>
        <p className="mt-3 max-w-prose">
          There is also a commercial interest: Pürblack could gain customers from people who read about peptides here.
          That is why the ratings, the grading rules and the corrections are published for anyone to check.
        </p>
      </section>

      <section id="how-pages-are-made" className="scroll-mt-6">
        <h2 className="text-xl font-semibold">How pages are researched and checked</h2>
        <p className="mt-3 max-w-prose">{SITE.method}</p>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>Studies are found by searching PubMed, and included whatever they found.</li>
          <li>
            Summaries are written from each study&rsquo;s abstract, so they can miss detail that appears only in the full
            paper.
          </li>
          <li>
            A script compares each study&rsquo;s authors, year and links with PubMed. It checks that the link is right, not
            that the summary is.
          </li>
          <li>Ratings rest only on the studies summarised here, and each one shows its reasons.</li>
          <li>
            Mistakes are fixed and listed in the{" "}
            <Link href="/corrections" className="link">
              corrections log
            </Link>
            .
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold">What this site does</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>
            Summarises peer-reviewed studies on peptides ({STUDIES.length} so far), saying what each found, what it
            cannot show, and who funded it.
          </li>
          <li>Rates the evidence for each use on a topic page, with the date the rating was last reviewed.</li>
          <li>Explains peptide terms and the legal and regulatory picture, with sources and dates.</li>
          <li>Publishes its study registry as a free download.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold">What it does not do</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>It does not give medical or legal advice or recommend that you use any peptide.</li>
          <li>It does not sell products.</li>
          <li>
            It does not test products. Product grades score public documents (lab reports, certification listings,
            labels, claims and company details) with the rubric published at{" "}
            <Link href="/grading-rubric" className="link">
              /grading-rubric
            </Link>
            , which was published before any product was graded. Grades for {GRADE_COUNTS.collagen} collagen products are on{" "}
            <Link href="/peptides/best-collagen-peptides" className="link">
              the collagen page
            </Link>{" "}
            and for {GRADE_COUNTS.oralOther} other oral peptide products, including Pürblack&rsquo;s, on{" "}
            <Link href="/peptides/oral-peptides" className="link">
              the oral peptides page
            </Link>
            , and for {GRADE_COUNTS.topical} peptide creams and serums on{" "}
            <Link href="/peptides/best-peptides-for-skin" className="link">
              the skin page
            </Link>
            , each with a full scoring sheet. A grade does not say whether a product works.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold">How to judge it</h2>
        <p className="mt-3 max-w-prose">
          Read the{" "}
          <Link href="/editorial-policy" className="link">
            editorial policy
          </Link>
          , the{" "}
          <Link href="/science/methodology" className="link">
            methodology
          </Link>{" "}
          and the{" "}
          <Link href="/corrections" className="link">
            corrections log
          </Link>
          , and check any summary against the linked paper. The{" "}
          <Link href="/data" className="link">
            full registry
          </Link>{" "}
          is downloadable.
        </p>
      </section>

      {SITE.contactEmail && (
        <section>
          <h2 className="text-xl font-semibold">Contact</h2>
          <p className="mt-3">
            To report an error or send a study for consideration, email{" "}
            <a href={`mailto:${SITE.contactEmail}`} className="link">
              {SITE.contactEmail}
            </a>
            .
          </p>
        </section>
      )}

      <p className="text-sm text-muted">{SITE.disclaimer} Last reviewed {formatDate(SITE.lastReviewed)}.</p>
    </div>
  );
}
