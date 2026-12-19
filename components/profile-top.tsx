import type { ReactNode } from "react";
import Link from "next/link";
import { PROFILE_FACTS } from "@/lib/profiles";
import { STUDIES, TOPIC_LABEL } from "@/lib/studies";
import { SIZE } from "@/lib/study-meta";
import { LEVEL_LABEL, type Level } from "@/lib/topics";
import { PEPTIDE_STATUS, STATUS_LABEL } from "@/lib/peptide-status";
import { tierOf } from "@/lib/evidence-tier";
import { formatDate } from "@/lib/format";
import { LEVEL_ORDER, RatingBadge } from "@/components/evidence-meter";
import { EvidenceDot } from "@/components/evidence-dots";
import { FundingMix } from "@/components/evidence-charts";
import { HumanEvidence } from "@/components/human-evidence";
import { KIND_LABEL, guideFor } from "@/lib/guides";
import { Byline } from "@/components/byline";
import { CARD, Eyebrow } from "@/components/ui";
import { PageContents } from "@/components/page-contents";
import { PhoneClamp } from "@/components/phone-clamp";
import { rating, withTerms } from "@/components/profile-facts";
import { ROUTE_LABEL } from "@/components/ranked-list";
import { StudyMix } from "@/components/study-mix";
import { StudyTimeline } from "@/components/study-timeline";

const PILL = "inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-sm font-semibold leading-snug";
const PLAIN = "border border-line bg-bg text-soft";
const ROW = "border-t border-line-soft py-4";
const AREA = "block font-mono text-xs font-medium uppercase tracking-[0.06em] text-muted";

/** Every rating this peptide has, as a range from the weakest to the strongest: never only the best one. */
function EvidenceRange({ levels, label }: { levels: Level[]; label: string }) {
  const sorted = levels.filter((l) => l !== "unassessed").sort((a, b) => LEVEL_ORDER.indexOf(b) - LEVEL_ORDER.indexOf(a));
  if (!sorted.length) return null;
  const ends = [...new Set([sorted[0], sorted[sorted.length - 1]])];
  const text = ends.map((l, i) => LEVEL_LABEL[l].toLowerCase()).join(" to ");
  return (
    <li className={`${PILL} ${ends.length === 1 ? tierOf(ends[0])!.pill : "border border-line bg-bg text-fg"}`}>
      <span aria-hidden className="flex gap-1">
        {ends.map((l) => (
          <EvidenceDot key={l} tier={tierOf(l)!} size="lg" />
        ))}
      </span>
      {label}: {text}
    </li>
  );
}

/**
 * The top of every peptide profile, always in the same order: name, evidence range, short answer and key numbers, then
 * how many people the human evidence rests on, each rating, and the studies behind them. `children` is the short
 * answer's text; everything else comes from lib/profiles.ts and the registries.
 */
export function ProfileTop({
  path,
  name,
  title,
  reviewed,
  children,
}: {
  path: string;
  name: string;
  title: string;
  reviewed: string;
  children: ReactNode;
}) {
  const f = PROFILE_FACTS[path];
  if (!f) throw new Error(`lib/profiles.ts: no facts for ${path}`);
  const studies = STUDIES.filter((s) => s.peptides.includes(f.peptide));
  const safety = f.safety ? rating("safety", f.safety) : undefined;
  const [big, rest] = title.split(": ");
  const { study } = f.human;
  const pooled = study && !STUDIES.find((s) => s.id === study)?.kind.startsWith("human");
  const controlled = studies.filter((s) => s.kind === "human-controlled").length;

  return (
    <>
      <div className="band -mt-8 border-b border-line bg-card pb-12 pt-5 sm:-mt-10 lg:pb-14">
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <Link href="/peptides" className="link">
            What are peptides?
          </Link>{" "}
          / {name}
        </nav>
        <div className="mt-7 grid grid-cols-1 gap-x-12 gap-y-9 md:grid-cols-[minmax(0,1fr)_18rem] lg:grid-cols-[minmax(0,1fr)_22rem]">
          <div>
            <Eyebrow>
              {KIND_LABEL[guideFor(path).kind]} · Reviewed {formatDate(reviewed)}
            </Eyebrow>
            <h1 className="mt-4 font-bold">
              <span className="block text-name tracking-[-0.04em]">{big}</span>
              {rest && (
                <>
                  <span className="sr-only">: </span>
                  <span className="mt-2 block text-2xl font-semibold tracking-[-0.015em] text-muted first-letter:uppercase sm:text-3xl">{rest}</span>
                </>
              )}
            </h1>
            <Byline path={path} className="mt-4" />
            <ul aria-label="At a glance" className="mt-6 flex flex-wrap gap-2">
              {/* Says which use is meant: a profile can have human studies and still have a use with no trial. */}
              <EvidenceRange
                label={new Set(f.ratings.map(([t]) => t)).size === 1 ? TOPIC_LABEL[f.ratings[0][0]] : "By use"}
                levels={f.ratings.map(([t, subject]) => rating(t, subject).level)}
              />
              <li className={`${PILL} ${PLAIN}`}>{STATUS_LABEL[PEPTIDE_STATUS[f.peptide].kind]}</li>
              {f.routes?.length ? <li className={`${PILL} ${PLAIN}`}>{f.routes.map((r) => ROUTE_LABEL[r]).join(" · ")}</li> : null}
            </ul>
            <section aria-labelledby="short-answer" className="mt-8 border-t-2 border-fg pt-5">
              <h2 id="short-answer" className="sr-only">
                Short answer
              </h2>
              <p aria-hidden className="eyebrow text-muted">
                Short answer
              </p>
              <div className="mt-2">
                <PhoneClamp fade="from-card">
                  <p className="max-w-[58ch] text-xl leading-relaxed [text-wrap:pretty]">{children}</p>
                </PhoneClamp>
              </div>
            </section>
          </div>
          <section aria-labelledby="numbers" className="self-start rounded-panel bg-band p-6 text-white lg:p-7">
            <h2 id="numbers" className="eyebrow text-band-accent">
              By the numbers
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-5 gap-y-5">
              {study !== undefined && (
                <Stat wide n={study ? SIZE[study].people : 0}>
                  {study ? (pooled ? "people in all the human studies" : "people in the largest human study") : "human trials found in our searches"}
                </Stat>
              )}
              {study !== null && <Stat n={controlled}>controlled human {controlled === 1 ? "trial" : "trials"} summarised</Stat>}
              <Stat n={studies.length}>studies summarised, of every kind</Stat>
            </ul>
            <div className="mt-6 border-t border-band-line pt-5 text-sm leading-relaxed text-band-soft">
              <p className="mb-4 text-white">{f.what}</p>
              <p className="inline-block rounded-md bg-sand px-2 py-1 font-mono text-xs font-semibold text-[color:var(--band)]">
                US status, {formatDate(reviewed)}
              </p>
              <p className="mt-2.5">
                {withTerms(f.status)}{" "}
                <Link href="/peptides/legal-status" className="font-semibold text-white underline underline-offset-4">
                  Dated sources
                </Link>
              </p>
            </div>
          </section>
        </div>
      </div>

      <HumanEvidence facts={f} name={name} />

      <div className="mt-5 grid grid-cols-[repeat(auto-fit,minmax(min(25rem,100%),1fr))] items-start gap-5">
        <section aria-labelledby="ratings" className={`${CARD} sm:!p-8`}>
          <h2 id="ratings" className="text-3xl font-bold">
            How each use is rated
          </h2>
          <ul className="mt-4">
            {f.ratings.map(([topic, subject]) => {
              const { level } = rating(topic, subject);
              const tier = tierOf(level);
              return (
                <li key={`${topic}-${subject}`} className="border-t border-line-soft">
                  <Link href={`/science/topics/${topic}`} className="group block py-4">
                    <span className={AREA}>{TOPIC_LABEL[topic]}</span>
                    <span className="sr-only">: </span>
                    <span className="mt-1.5 block text-lg font-bold leading-snug group-hover:text-accent group-hover:underline">{subject}</span>
                    <span className="sr-only">: </span>
                    <span className="mt-2 flex items-center gap-2.5 text-sm font-semibold text-soft">
                      {tier && <EvidenceDot tier={tier} />}
                      {LEVEL_LABEL[level]}
                    </span>
                  </Link>
                </li>
              );
            })}
            {safety && (
              <li className={`${ROW} pb-0`}>
                <span className={AREA}>Safety</span>
                <div className="mt-1 flex flex-wrap items-center gap-x-4">
                  <RatingBadge level={safety.level} measures="safety" />
                  <Link href="/science/topics/safety" className="link-solo text-sm font-semibold">
                    Safety evidence
                  </Link>
                </div>
              </li>
            )}
          </ul>
        </section>
        <section aria-labelledby="mix" className={`${CARD} sm:!p-8`}>
          <h2 id="mix" className="text-3xl font-bold">
            The {studies.length} studies we summarised
          </h2>
          <div className="mt-6 space-y-9">
            <StudyMix studies={studies} title="What kind of studies they are" />
            <StudyTimeline studies={studies} />
            <FundingMix studies={studies} />
          </div>
        </section>
      </div>
    </>
  );
}

function Stat({ n, wide = false, children }: { n: number; wide?: boolean; children: ReactNode }) {
  return (
    <li className={wide ? "col-span-2 border-b border-band-line pb-5" : ""}>
      <span className={`block font-extrabold leading-none tracking-[-0.04em] ${wide ? "text-name" : "text-4xl"}`}>{n.toLocaleString("en-US")}</span>{" "}
      <span className="mt-1.5 block text-sm leading-snug text-band-soft">{children}</span>
    </li>
  );
}

/** The rest of a profile: its own sections, with "On this page" beside them (above them on phones). */
export function ProfileBody({ children }: { children: ReactNode }) {
  return (
    <div data-contents className="mt-16 grid grid-cols-1 gap-x-12 md:grid-cols-[11rem_minmax(0,1fr)] lg:grid-cols-[14rem_minmax(0,1fr)]">
      <PageContents side />
      <div className="max-w-[45rem] text-lg leading-[1.7] [&>section:first-child]:mt-0">{children}</div>
    </div>
  );
}
