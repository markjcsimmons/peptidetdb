import type { ReactNode } from "react";
import Link from "next/link";
import { PROFILE_FACTS } from "@/lib/profiles";
import { STUDIES, TOPIC_LABEL } from "@/lib/studies";
import { formatDate } from "@/lib/format";
import { RatingBadge } from "@/components/evidence-meter";
import { FundingMix } from "@/components/evidence-charts";
import { HumanEvidence } from "@/components/human-evidence";
import { PageKindLabel } from "@/components/guide-links";
import { CARD } from "@/components/ui";
import { PhoneClamp } from "@/components/phone-clamp";
import { StatusChip, rating, withTerms } from "@/components/profile-facts";
import { ROUTE_LABEL } from "@/components/ranked-list";
import { RouteIcon } from "@/components/route-icon";
import { StudyMix } from "@/components/study-mix";
import { StudyTimeline } from "@/components/study-timeline";

const ROW = "border-b border-line py-3 first:pt-0 last:border-b-0 last:pb-0";
const DT = "text-sm text-muted";

/**
 * The top of every peptide profile, always in the same order: the short answer beside the key facts, how many people
 * the human evidence rests on, then each rating and the studies behind it. `children` is the short answer's text;
 * everything else comes from lib/profiles.ts and the registries.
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

  return (
    <>
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/peptides" className="link">
          What are peptides?
        </Link>{" "}
        / {name}
      </nav>
      <PageKindLabel path={path} />
      <div className="mt-2 grid grid-cols-1 gap-x-8 gap-y-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div>
          <h1 className="text-4xl font-bold sm:text-5xl [text-wrap:balance]">{title}</h1>
          <h2 id="short-answer" className="sr-only">
            Short answer
          </h2>
          <div className="mt-5">
            <PhoneClamp fade="from-bg">
              <p className="max-w-prose text-lg [text-wrap:pretty]">
                {children}
              </p>
            </PhoneClamp>
          </div>
          <HumanEvidence facts={f} />
        </div>
        <section aria-labelledby="facts" className={`${CARD} self-start`}>
          <h2 id="facts" className="sr-only">
            Quick facts
          </h2>
          <dl className="gap-x-10 md:max-lg:-mt-3 md:max-lg:columns-2 md:max-lg:[&>div]:!pt-3 [&>div]:break-inside-avoid">
            <div className={ROW}>
              <dt className={DT}>What it is</dt>
              <dd>{f.what}</dd>
            </div>
            {f.routes?.length ? (
              <div className={ROW}>
                <dt className={DT}>Forms discussed here</dt>
                <dd className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                  {f.routes.map((r) => (
                    <span key={r} className="inline-flex items-center gap-1.5">
                      <RouteIcon route={r} />
                      {ROUTE_LABEL[r]}
                    </span>
                  ))}
                </dd>
              </div>
            ) : null}
            <div className={ROW}>
              <dt className={DT}>US status (as of {formatDate(reviewed)})</dt>
              <dd className="mt-1 text-sm text-soft">
                <span className="mb-1.5 block">
                  <StatusChip peptide={f.peptide} />
                  <span className="sr-only">. </span>
                </span>
                {withTerms(f.status)}{" "}
                <Link href="/peptides/legal-status" className="link">
                  Dated sources
                </Link>
              </dd>
            </div>
            <div className={ROW}>
              <dt className={DT}>Last reviewed</dt>
              <dd>{formatDate(reviewed)}</dd>
            </div>
          </dl>
        </section>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section aria-labelledby="ratings" className={CARD}>
          <h2 id="ratings" className="text-2xl font-bold">
            How each use is rated
          </h2>
          <ul className="mt-4">
            {f.ratings.map(([topic, subject]) => (
              <li key={`${topic}-${subject}`} className={`${ROW} first:pt-3`}>
                <span className="block text-sm text-muted">{TOPIC_LABEL[topic]}</span>
                <span className="sr-only">: </span>
                <Link href={`/science/topics/${topic}`} className="link">
                  {subject}
                </Link>
                <div className="mt-2">
                  <RatingBadge level={rating(topic, subject).level} measures="benefit" />
                </div>
              </li>
            ))}
            {safety && (
              <li className={ROW}>
                <span className="block text-sm text-muted">Safety</span>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <RatingBadge level={safety.level} measures="safety" />
                  <Link href="/science/topics/safety" className="link">
                    Safety evidence
                  </Link>
                </div>
              </li>
            )}
          </ul>
        </section>
        <section aria-labelledby="mix" className={CARD}>
          <h2 id="mix" className="text-2xl font-bold">
            The {studies.length} studies we summarised
          </h2>
          <div className="mt-6 space-y-8">
            <StudyMix studies={studies} title="What kind of studies they are" />
            <StudyTimeline studies={studies} />
            <FundingMix studies={studies} />
          </div>
        </section>
      </div>
    </>
  );
}
