import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { absoluteUrl, formatDate } from "@/lib/format";
import { PaperLink } from "@/components/paper-link";
import { JsonLd } from "@/components/json-ld";
import { CARD, ShortAnswer } from "@/components/ui";
import { LEVEL_LABEL, TOPICS, type Level, type TopicRating } from "@/lib/topics";
import { STUDIES, TOPIC_LABEL, type Topic } from "@/lib/studies";
import { PEPTIDE_STATUS, STATUS_CHECKED, STATUS_LABEL } from "@/lib/peptide-status";
import { EvidenceMeter, LEVEL_ORDER, RatingBadge, levelTone } from "@/components/evidence-meter";
import { StatusChip } from "@/components/profile-facts";
import { PageKindLabel, RelatedGoals } from "@/components/guide-links";
import { PageContents } from "@/components/page-contents";
import { POPULAR, SEARCHES_DATED, type PopularEntry } from "@/components/popular-data";

export const metadata: Metadata = {
  title: "Most popular peptides, and what the evidence shows",
  description:
    "The 19 most-searched peptides in the US, from tirzepatide, semaglutide and collagen to BPC-157, MOTS-c and TB-500, with the best and least-supported use of each, its US status and how many studies we summarised.",
  alternates: { canonical: "/peptides/most-popular-peptides" },
};

const PATH = "/peptides/most-popular-peptides";
const REVIEWED = "2026-11-14";
type Resolved = PopularEntry & {
  rank: number;
  tied: boolean;
  resolved: (TopicRating & { topic: Topic; href: string })[];
  best?: TopicRating & { topic: Topic; href: string };
  worst?: TopicRating & { topic: Topic; href: string };
  studies: number;
};

function resolve(): Resolved[] {
  POPULAR.forEach((e, i) => {
    if (i > 0 && e.searches > POPULAR[i - 1].searches) {
      throw new Error(`most-popular-peptides: "${e.name}" has more searches than the entry above it`);
    }
  });
  return POPULAR.map((e) => {
    const resolved = e.ratings.map(([topic, subject]) => {
      if (TOPICS[topic].measures !== "benefit") throw new Error(`most-popular-peptides: ${topic} is not a benefit topic`);
      const i = TOPICS[topic].ratings.findIndex((x) => x.subject === subject);
      if (i < 0) throw new Error(`most-popular-peptides: "${subject}" is not a rating on the ${topic} topic page`);
      return { ...TOPICS[topic].ratings[i], topic, href: `/science/topics/${topic}#rating-${i + 1}` };
    });
    // A subject naming Pürblack would need the disclosure note on this page.
    if (resolved.some((r) => /p[uü]rblack/i.test(r.subject))) throw new Error(`most-popular-peptides: "${e.name}" shows a Pürblack rating`);
    const assessed = resolved
      .filter((r) => r.level !== "unassessed")
      .sort((a, b) => LEVEL_ORDER.indexOf(a.level) - LEVEL_ORDER.indexOf(b.level));
    const best = assessed[0];
    const last = assessed[assessed.length - 1];
    const studies = STUDIES.filter((s) => s.peptides.includes(e.id)).length;
    const rank = 1 + POPULAR.filter((x) => x.searches > e.searches).length;
    const tied = POPULAR.filter((x) => x.searches === e.searches).length > 1;
    return { ...e, rank, tied, resolved, best, worst: last && best && last.level !== best.level ? last : undefined, studies };
  });
}

const fmt = (n: number) => n.toLocaleString("en-US");
const list = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);
const WEAK: Level[] = ["preclinical", "none"];
/** Name as it reads mid-sentence: "Ipamorelin" becomes "ipamorelin", "BPC-157" and "GHK-Cu" stay as they are. */
const lc = (name: string) => (/^[A-Z][a-z]/.test(name) ? name[0].toLowerCase() + name.slice(1) : name);
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const WORDS = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const words = (n: number) => WORDS[n] ?? String(n);
const names = (rs: { name: string }[]) => list(rs.map((r) => lc(r.name)));

function LevelWords({ level }: { level: Level }) {
  return (
    <>
      <EvidenceMeter level={level} size="sm" labelled={false} />
      <span className={`mt-1.5 block text-sm font-semibold leading-snug ${levelTone(level) === "warn" ? "text-warn" : "text-accent"}`}>
        {LEVEL_LABEL[level]}
      </span>
    </>
  );
}

export default function MostPopularPeptidesPage() {
  const rows = resolve();
  const top10 = rows.filter((r) => r.rank <= 10);
  const strong = top10.filter((r) => r.best?.level === "consistent");
  const weak = top10.filter((r) => r.best && WEAK.includes(r.best.level));
  const unrated = top10.filter((r) => !r.best);
  const middle = top10.filter((r) => r.best && !WEAK.includes(r.best.level) && r.best.level !== "consistent");
  const approved = rows.filter((r) => PEPTIDE_STATUS[r.id].kind === "approved");
  const riskList = rows.filter((r) => PEPTIDE_STATUS[r.id].kind === "fda-risk-list");
  // The FAQ names tesamorelin's approved use.
  if (!approved.some((r) => r.id === "tesamorelin")) throw new Error("most-popular-peptides: FAQ assumes tesamorelin is approved");
  // The short answer below says the three most-searched are the best supported; keep that true.
  if (rows.slice(0, 3).map((r) => r.id).join() !== "tirzepatide,semaglutide,collagen" || rows.slice(0, 3).some((r) => r.best?.level !== "consistent")) {
    throw new Error("most-popular-peptides: the short answer assumes the top three are rated consistent");
  }

  const FAQ: { q: string; a: string }[] = [
    {
      q: "What are the most popular peptides?",
      a: `By US Google searches (Semrush estimates, ${formatDate(SEARCHES_DATED)}), the most searched are ${list(
        rows.slice(0, 6).map((r) => `${lc(r.name)} (about ${fmt(r.searches)} a month)`),
      )}. Below them come ${names(rows.slice(6, 10))}.`,
    },
    {
      q: "Are the most popular peptides the ones with the best evidence?",
      a: `Only at the very top. ${cap(names(strong))} have consistent results in human trials for at least one use. Of the rest of the top ten, ${names(
        weak,
      )} have only animal evidence or no human trial we could find${unrated.length ? `, and ${names(unrated)} is not rated` : ""}.`,
    },
    {
      q: "Which popular peptides are FDA-approved?",
      a: `Of the ${rows.length} peptides on this page, ${names(approved)} are FDA-approved prescription drugs, tesamorelin only for abdominal fat in people with HIV. ${cap(words(riskList.length))} others, including ${names(
        riskList.slice(0, 4),
      )}, are not approved and appear on FDA's compounding safety-risk page. Collagen and marine collagen are sold as supplements.`,
    },
    {
      q: "Why are peptides like BPC-157 so popular if the human evidence is thin?",
      a: "We do not measure why people search. A 2026 sports-medicine review we summarised says rigorous human safety data on these peptides are scarce, and discusses how the placebo effect and social media amplify perceived benefit.",
    },
  ];

  return (
    <article className="relative mx-auto max-w-3xl lg:mx-0">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: SITE.name, item: absoluteUrl("/") },
            { "@type": "ListItem", position: 2, name: "What are peptides?", item: absoluteUrl("/peptides") },
            { "@type": "ListItem", position: 3, name: "Most popular peptides", item: absoluteUrl(PATH) },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Most popular peptides by US searches",
          itemListElement: rows.map((r, i) => ({ "@type": "ListItem", position: i + 1, name: r.name, url: absoluteUrl(`${PATH}#${r.id}`) })),
        }}
      />
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/peptides" className="link">
          What are peptides?
        </Link>{" "}
        / Most popular peptides
      </nav>
      <PageKindLabel path={PATH} />
      <h1 className="mt-2 text-4xl font-bold leading-[1.05] sm:text-5xl">The most popular peptides, and what the evidence shows</h1>
      <p className="mt-2 text-sm text-muted">
        Last reviewed {formatDate(REVIEWED)}. Search figures dated {formatDate(SEARCHES_DATED)}.
      </p>

      <ShortAnswer className="mt-6">
        <p className="max-w-prose text-lg leading-relaxed sm:text-xl sm:leading-relaxed [text-wrap:pretty]">
          The three most-searched peptides in the US, tirzepatide, semaglutide and collagen peptides, are also among the best supported: each has consistent results in human trials for at least one use, and the first two
          are prescription drugs. Below them the picture changes. Of the rest of the top ten, {words(weak.length)} (
          {names(weak)}) have only animal evidence or no human trial we could find, {words(middle.length)} ({names(middle)})
          have limited human evidence{unrated.length ? <>, and {names(unrated)} is not rated</> : null}. <strong>Popular is not the same as proven.</strong>
        </p>
      </ShortAnswer>

      <section className="mt-14">
        <h2 className="text-3xl font-bold leading-[1.15]">The list</h2>
        <div className="mt-6 overflow-hidden rounded-card border border-line bg-card">
          <table className="w-full text-left text-sm">
            <caption className="px-5 pb-1 pt-5 text-left text-caption font-semibold text-muted sm:px-6">
              At a glance: ordered by searches, not by evidence
            </caption>
            <thead className="text-muted">
              <tr>
                <th scope="col" className="w-12 px-3 py-2 pl-5 font-medium sm:pl-6">
                  Rank
                </th>
                <th scope="col" className="px-3 py-2 font-medium">
                  Peptide
                </th>
                <th scope="col" className="px-3 py-2 text-right font-medium">
                  Searches a month
                </th>
                <th scope="col" className="hidden w-[34%] px-3 py-2 pr-5 font-medium sm:table-cell sm:pr-6">
                  Best-supported use
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-t border-line">
                  <td className="px-3 py-3 pl-5 align-top font-bold sm:pl-6">
                    {r.rank}
                    {r.tied && <span className="block text-caption font-medium text-muted">(tied)</span>}
                  </td>
                  <td className="px-3 py-3 align-top">
                    <a href={`#${r.id}`} className="link font-medium">
                      {r.name}
                    </a>
                    <span className="mt-2 block sm:hidden" data-md-skip>
                      {r.best ? <LevelWords level={r.best.level} /> : <span className="text-sm text-muted">Not rated</span>}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-right align-top tabular-nums">{fmt(r.searches)}</td>
                  <td className="hidden px-3 py-3 pr-5 align-top sm:table-cell sm:pr-6">
                    {r.best ? <LevelWords level={r.best.level} /> : <span className="text-sm text-muted">Not rated</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 max-w-prose text-sm text-muted">
          Ordered by US searches, not by evidence.{" "}
          <a href="#how-we-measured" className="link">
            How we measured popularity
          </a>
        </p>
        <PageContents />

        <ol className="mt-8 space-y-6">
          {rows.map((r) => {
            const st = PEPTIDE_STATUS[r.id];
            return (
              <li key={r.id} id={r.id} className={`${CARD} scroll-mt-6`}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-xl font-bold leading-tight">
                    <span className="text-muted">
                      {r.rank}
                      {r.tied ? "=" : ""}
                    </span>{" "}
                    {r.name}
                  </h3>
                  <p className="text-sm text-muted">
                    <span className="font-semibold tabular-nums text-fg">{fmt(r.searches)}</span> US searches a month
                    {r.related?.map((x) => (
                      <span key={x.keyword} className="block text-caption">
                        {" "}
                        &ldquo;{x.keyword}&rdquo;: {fmt(x.searches)}
                      </span>
                    ))}
                  </p>
                </div>
                <p className="mt-3">
                  <StatusChip peptide={r.id} />
                </p>
                <p className="mt-3 text-soft [text-wrap:pretty]">{r.note}</p>

                {r.best ? (
                  <div className={`mt-5 grid gap-5 border-t border-line pt-4 ${r.worst ? "sm:grid-cols-2" : ""}`}>
                    <div>
                      <p className="text-caption font-semibold text-muted">
                        {r.worst ? "Best supported" : r.resolved.length > 1 ? "Every use we rated" : "Our rating"}
                      </p>
                      <p className="mt-1 text-sm">
                        <Link href={r.best.href} className="link">
                          {r.worst || r.resolved.length === 1 ? r.best.subject : `${r.resolved.length} uses, all at the same level`}
                        </Link>{" "}
                        <span className="block text-caption text-muted">
                          {(() => {
                            const pages = r.worst ? [r.best.topic] : [...new Set(r.resolved.map((x) => x.topic))];
                            return `(evidence ${pages.length > 1 ? "pages" : "page"}: ${pages.map((t) => TOPIC_LABEL[t]).join("; ")})`;
                          })()}
                        </span>
                      </p>
                      <div className="mt-2">
                        <RatingBadge level={r.best.level} measures="benefit" />
                      </div>
                    </div>
                    {r.worst && (
                      <div>
                        <p className="text-caption font-semibold text-muted">Least supported</p>
                        <p className="mt-1 text-sm">
                          <Link href={r.worst.href} className="link">
                            {r.worst.subject}
                          </Link>{" "}
                          <span className="block text-caption text-muted">(evidence page: {TOPIC_LABEL[r.worst.topic]})</span>
                        </p>
                        <div className="mt-2">
                          <RatingBadge level={r.worst.level} measures="benefit" />
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="mt-5 border-t border-line pt-4 text-sm text-muted">Not rated on our evidence pages.</p>
                )}

                <p className="mt-5 text-sm text-muted">
                  {r.resolved.length > 1 && (
                    <>
                      {r.resolved.length} uses rated.{" "}
                    </>
                  )}
                  <Link href={`/science?peptide=${r.id}#explore`} className="link">
                    {r.studies} {r.studies === 1 ? "study" : "studies"} summarised
                  </Link>{" "}
                  ·{" "}
                  <Link href={r.more.href} className="link">
                    {r.more.label}
                  </Link>
                  .{" "}
                  <span className="mt-1 block text-caption">
                    US status: {st.note}
                    {st.sources.length > 0 && (
                      <>
                        {" "}
                        Source:{" "}
                        {st.sources.map((s, i) => (
                          <span key={s.url}>
                            {i > 0 && "; "}
                            <a href={s.url} target="_blank" rel="noopener noreferrer" className="link">
                              {s.label}
                            </a>
                          </span>
                        ))}
                        .
                      </>
                    )}
                  </span>
                </p>
              </li>
            );
          })}
        </ol>
        <p className="mt-6 max-w-prose text-sm text-muted">
          {STATUS_LABEL.supplement} and {STATUS_LABEL.cosmetic.toLowerCase()} describe how products are sold, not an FDA
          decision. Nothing here is legal advice.
        </p>
      </section>


      <section className="mt-14">
        <h2 id="how-we-measured" className="scroll-mt-6 text-3xl font-bold leading-[1.15]">How we measured popularity</h2>
        <p className="mt-4 max-w-prose text-soft [text-wrap:pretty]">
          &ldquo;Popular&rdquo; here means searched for. The figures are Semrush estimates of average monthly Google searches in
          the US for each peptide&rsquo;s name, from our keyword research of {formatDate(SEARCHES_DATED)}. They are modelled
          estimates, not counts, and they measure interest, not how many people use a peptide or whether it works. Spellings and
          combinations (such as &ldquo;CJC-1295 ipamorelin&rdquo;) are shown separately, not added in. Our research covered{" "}
          144 search terms; a peptide missing from this page may not have been among them, so this is not a census.
        </p>
        <p className="mt-4 max-w-prose text-soft [text-wrap:pretty]">
          Beside each peptide we show its best- and least-supported use, taken from the ratings on our evidence pages, so the
          numbers here always match them. A rating measures how strong the human evidence is, not how large a benefit is or
          whether something is safe. US status was checked {formatDate(STATUS_CHECKED)} against FDA&rsquo;s approval records and
          its compounding safety-risk page; see the{" "}
          <Link href="/peptides/legal-status" className="link">
            legal status page
          </Link>
          . Nobody paid for a place on this page, and there are no affiliate links.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-bold leading-[1.15]">Searched for, but not covered here</h2>
        <ul className="mt-4 max-w-prose list-disc space-y-2 pl-6 text-soft">
          <li>
            <strong className="text-fg">IGF-1 LR3</strong> (about 14,800 searches a month) is not in our study registry: we have
            not summarised any study of it. That is a gap in our coverage, not a finding.
          </li>
          <li>
            <strong className="text-fg">&ldquo;Growth hormone peptides&rdquo;</strong> (about 3,600) is a group, not one peptide;
            tesamorelin, sermorelin, ipamorelin and CJC-1295 above belong to it, and the{" "}
            <Link href="/peptides/peptides-for-muscle-growth" className="link">
              muscle growth page
            </Link>{" "}
            covers them together.
          </li>
          <li>
            Peptides we have studies for but that were not in our keyword research, such as bremelanotide (PT-141), are on the{" "}
            <Link href="/peptides/a-z" className="link">
              A–Z list
            </Link>
            .
          </li>
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-bold leading-[1.15]">Common questions</h2>
        <div className="mt-5 space-y-6">
          {FAQ.map((f) => (
            <div key={f.q}>
              <h3 className="font-semibold">{f.q}</h3>
              <p className="mt-1 max-w-prose text-muted">
                {f.a}
                {f.q.startsWith("Why") && (
                  <>
                    {" "}
                    (
                    <PaperLink id="mendias-2026" via="doi">
                      Mendias 2026
                    </PaperLink>
                    )
                  </>
                )}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14 rounded-card border border-line bg-card p-7">
        <h2 className="text-xl font-bold">Keep going</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            { href: "/peptides/by-goal", label: "Peptides by goal" },
            { href: "/peptides/a-z", label: "Peptides A–Z" },
            { href: "/peptides/legal-status", label: "Are peptides legal?" },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="flex min-h-14 items-center rounded-tile border border-line bg-bg px-[18px] py-3 font-medium hover:border-accent"
            >
              {l.label}
            </Link>
          ))}
        </div>
      </section>

      <RelatedGoals path={PATH} />

      <p className="mt-10 text-sm text-muted">
        {SITE.disclaimer} Last reviewed {formatDate(REVIEWED)}.
      </p>
    </article>
  );
}
