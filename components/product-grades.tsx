import type { ReactNode } from "react";
import Link from "next/link";
import { formatDate } from "@/lib/format";
import { RUBRIC, DEDUCTIONS } from "@/lib/rubric";
import {
  ALL_GRADES,
  CRITERIA,
  GRADES_CHECKED_ON,
  SCORING_RULES,
  SHEETS_PAGE,
  isPurblack,
  categoryPoints,
  ranked,
  result,
  type BandLabel,
  type ClaimArea,
  type ProductGrade,
  type Source,
} from "@/lib/grades";
import { DisclosureNote } from "@/components/disclosure-note";

/** The grade in words. Colour only backs up the text. */
export function BandName({ band }: { band: BandLabel }) {
  const tone = band === "Well documented" || band === "Documented" ? "text-accent" : band === "Not graded" ? "text-muted" : "text-warn";
  return <span className={`whitespace-nowrap text-sm font-semibold ${tone}`}>{band}</span>;
}

/**
 * Summary table of graded products, best documented first. With `linkToSheetPage`, each row links to the page that
 * carries its group's scoring sheets; otherwise to the sheet on the same page.
 */
export function GradeTable({ grades, linkToSheetPage = false }: { grades: ProductGrade[]; linkToSheetPage?: boolean }) {
  return (
    <div className="mt-8 border-b border-line">
      <table className="w-full text-left">
        <caption className="pb-1 text-left text-sm text-muted">
          Documentation grades, out of 100
        </caption>
        <thead className="text-sm text-muted">
          <tr>
            <th scope="col" className="py-2 pr-4 font-normal">
              Product
            </th>
            <th scope="col" className="w-20 py-2 pr-4 font-normal">
              Points
            </th>
            <th scope="col" className="hidden w-[22%] py-2 font-normal sm:table-cell">
              Grade
            </th>
          </tr>
        </thead>
        <tbody>
          {grades.map((g) => {
            const r = result(g);
            return (
              <tr key={g.id} className="border-t border-line">
                <td className="py-4 pr-4 align-top">
                  <a href={`${linkToSheetPage ? SHEETS_PAGE[g.group].path : ""}#grade-${g.id}`} className="link font-semibold">
                    {g.brand} {g.product}
                  </a>
                  <span className="sr-only">: </span>
                  <span className="mt-1 block text-sm text-muted [text-wrap:pretty]">{g.summary}</span>
                  {/* Small screens: the grade column is hidden, so the band sits under the name. Skipped in markdown. */}
                  <span className="mt-2 block sm:hidden" data-md-skip>
                    <BandName band={r.band} />
                  </span>
                </td>
                <td className="py-4 pr-4 align-top">
                  <span className="font-heading text-2xl leading-none tabular-nums">
                    {r.total}
                    <span className="sr-only"> of 100</span>
                  </span>
                </td>
                <td className="hidden py-4 align-top sm:table-cell">
                  <BandName band={r.band} />
                  {r.uncapped && <span className="mt-1.5 block text-caption text-muted">Capped: points alone would give {r.uncapped}</span>}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function Sources({ sources }: { sources: Source[] }) {
  return (
    <span className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-caption">
      {sources.map((s) =>
        s.href.startsWith("/") ? (
          <Link key={s.href + s.label} href={s.href} className="link">
            {s.label}
          </Link>
        ) : (
          <a key={s.href + s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="link">
            {s.label}
          </a>
        ),
      )}
    </span>
  );
}

/** The full scoring sheet for one product: every criterion, its points, what we saw and the source. Collapsed by default. */
export function ScoringSheet({ g }: { g: ProductGrade }) {
  const r = result(g);
  return (
    <details id={`grade-${g.id}`} className="scroll-mt-6 border-t border-line py-4 [&[open]>summary_.chev]:rotate-90">
      <summary className="flex cursor-pointer list-none items-start gap-3 [&::-webkit-details-marker]:hidden">
        <span aria-hidden className="chev mt-1 text-muted transition-transform" data-md-skip>
          ▸
        </span>
        <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-4 gap-y-2">
          <span className="min-w-0 flex-1">
            <span className="block text-xl font-bold leading-tight">
              {g.brand} <span className="text-base font-medium text-muted">{g.product}</span>
            </span>
            <span className="sr-only">: </span>
            <span className="block text-sm text-muted">{g.form}</span>
          </span>
          <span className="font-heading text-2xl tabular-nums">
            {r.total}
            <span className="text-sm text-muted [font-family:var(--font-body)]">/100</span>
          </span>
          <span>
            <BandName band={r.band} />
          </span>
        </span>
      </summary>

      <div className="mt-5">
        <p className="max-w-prose text-soft [text-wrap:pretty]">{g.summary}</p>
        {r.caps.length > 0 && (
          <p className="mt-2 max-w-prose text-sm text-warn [text-wrap:pretty]">
            {r.caps.join(" ")} {r.uncapped && <>(The points alone would give {r.uncapped}.)</>}
          </p>
        )}
        <p className="mt-2 text-caption text-muted">
          Rubric version {g.rubricVersion}. Product page checked {formatDate(g.checkedOn)}; lab reports and registries checked{" "}
          {formatDate(g.documentsCheckedOn)}.
        </p>

        {RUBRIC.map((cat) => {
          const cp = categoryPoints(g, cat.id);
          return (
            <div key={cat.id} className="mt-5 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <caption className="pb-2 text-left font-semibold text-fg">
                  {cat.name}: {cp.got} of {cp.max}
                </caption>
                <thead className="sr-only">
                  <tr>
                    <th scope="col">Criterion</th>
                    <th scope="col">Points</th>
                    <th scope="col">What we found</th>
                  </tr>
                </thead>
                <tbody>
                  {cat.criteria.map((k) => {
                    const s = g.scores[k.id];
                    return (
                      <tr key={k.id} className="border-t border-line">
                        <th scope="row" className="w-[30%] py-2.5 pr-3 align-top font-medium text-fg">
                          {k.name}
                        </th>
                        <td className="w-20 py-2.5 pr-3 align-top font-semibold tabular-nums">
                          {s.points === null ? (
                            <span className="text-warn">0 (could not check)</span>
                          ) : (
                            <>
                              {s.points}/{k.points}
                            </>
                          )}
                        </td>
                        <td className="py-2.5 align-top text-soft">
                          <span className="block [text-wrap:pretty]">{s.note}</span>
                          <span className="sr-only"> Sources: </span>
                          <Sources sources={s.sources} />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          );
        })}

        <p className="mt-5 text-sm text-soft">
          <strong className="text-fg">Deductions:</strong>{" "}
          {g.deductions.length === 0
            ? `none (${DEDUCTIONS.map((d) => d.name.toLowerCase()).join("; ")}: not found).`
            : g.deductions.map((d) => `${DEDUCTIONS.find((x) => x.id === d.id)!.name}: ${d.note}`).join(" ")}
        </p>
      </div>
    </details>
  );
}

/** The steps used below each criterion's maximum, the same for every product. */
export function ScoringRules() {
  return (
    <details className="mt-6">
      <summary className="cursor-pointer font-semibold">How partial points were given</summary>
      <p className="mt-3 max-w-prose text-sm text-soft [text-wrap:pretty]">
        The rubric sets the maximum for each criterion. These are the steps we used below the maximum, the same for every
        product.
      </p>
      <dl className="mt-3 space-y-3 text-sm">
        {CRITERIA.map((k) => (
          <div key={k.id}>
            <dt className="font-semibold text-fg">
              {k.name} ({k.points})
            </dt>
            <dd className="max-w-prose text-soft [text-wrap:pretty]">{SCORING_RULES[k.id]}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}

const AREA_WORDS: Record<ClaimArea, string> = {
  skin: "skin",
  joints: "joints",
  tendons: "tendons or ligaments",
  bone: "bones",
  hair: "hair",
  muscle: "muscle",
  gut: "gut health",
  sleep: "sleep",
  brain: "memory or focus",
  stress: "stress",
  "blood-pressure": "blood pressure or blood vessels",
  eye: "the eyes",
  immune: "immune function",
};

/**
 * For a list page: every graded product whose seller claims this benefit for its peptide or collagen ingredients,
 * with links to the full scoring sheets. Grades score documentation and claims, not whether a product works. If a
 * Pürblack product is in the table, the section carries the one-line disclosure (the operator works for Pürblack).
 */
export function GradedProducts({ area, ratingNote }: { area: ClaimArea; ratingNote: ReactNode }) {
  const grades = ranked(undefined, area);
  if (grades.length === 0) return null;
  const groups = [...new Set(grades.map((g) => g.group))];
  const hasPurblack = grades.some(isPurblack);
  return (
    <section className="mt-14">
      <h2 className="text-3xl font-bold leading-[1.15]">Products that claim {AREA_WORDS[area]}, graded</h2>
      {hasPurblack && <DisclosureNote graded />}
      <p className="mt-4 max-w-prose text-soft [text-wrap:pretty]">
        {grades.length === 1 ? "One product" : `${grades.length} products`} we graded make a claim about {AREA_WORDS[area]}{" "}
        on their own pages. Each is scored out of 100 with our{" "}
        <Link href="/grading-rubric" className="link">
          published rubric
        </Link>
        : lab reports for the lot you buy, certification listings we found in the certifier&rsquo;s own directory, the
        label, and whether the claims stay within the human evidence. {ratingNote} A grade is about what can be checked,
        not whether one product works better than another: no trial has compared these products.
      </p>
      <GradeTable grades={grades} linkToSheetPage />
      <p className="mt-3 text-sm text-muted [text-wrap:pretty]">
        Checked {formatDate(GRADES_CHECKED_ON)}. Select a product for its full scoring sheet, with the points, what we found
        and a link for every criterion ({groups.map((gr, i) => (
          <span key={gr}>
            {i > 0 && "; "}
            <Link href={`${SHEETS_PAGE[gr].path}#grades`} className="link">
              {SHEETS_PAGE[gr].title}
            </Link>
          </span>
        ))}
        ). We take no payment or affiliate commission from any brand.
      </p>
    </section>
  );
}

/**
 * For the athletes page: graded products found in the directory of a programme that tests for substances banned in
 * sport (8 points on the certification criterion). A listing is not a WADA endorsement and does not remove all risk.
 */
export function SportListedProducts() {
  const grades = ALL_GRADES.filter((g) => g.scores.certification.points === 8).sort(
    (a, b) => result(b).total - result(a).total || a.brand.localeCompare(b.brand),
  );
  if (grades.length === 0) return null;
  const groups = [...new Set(grades.map((g) => g.group))];
  return (
    <section className="mt-14">
      <h2 className="text-3xl font-bold leading-[1.15]">Graded products listed by a sport-testing programme</h2>
      {grades.some(isPurblack) && (
        <DisclosureNote graded />
      )}
      <p className="mt-4 max-w-prose text-soft [text-wrap:pretty]">
        Of the products we have graded, these {grades.length} appear in the public directory of a programme that tests for
        substances banned in sport (NSF Certified for Sport or Informed Choice). WADA does not test or approve supplements,
        and says such schemes reduce but do not remove the risk of an inadvertent doping finding. Each product is scored out
        of 100 with our{" "}
        <Link href="/grading-rubric" className="link">
          published rubric
        </Link>
        , which measures what can be checked, not whether a product works. Check your exact product, flavour and lot in the
        programme&rsquo;s own directory before use.
      </p>
      <GradeTable grades={grades} linkToSheetPage />
      <p className="mt-3 text-sm text-muted [text-wrap:pretty]">
        Checked {formatDate(GRADES_CHECKED_ON)}. Full scoring sheets:{" "}
        {groups.map((gr, i) => (
          <span key={gr}>
            {i > 0 && "; "}
            <Link href={`${SHEETS_PAGE[gr].path}#grades`} className="link">
              {SHEETS_PAGE[gr].title}
            </Link>
          </span>
        ))}
        . We take no payment or affiliate commission from any brand.
      </p>
    </section>
  );
}
