import Link from "next/link";
import type { ProfileFacts } from "@/lib/profiles";
import { SIZE } from "@/lib/study-meta";
import { STUDIES } from "@/lib/studies";

/** The yardstick: one large trial of an approved peptide drug (tirzepatide, SURMOUNT-1). */
const SCALE_STUDY = "jastreboff-2022";
/** Dots in a full row. */
const COLS = 127;

/** `n` people as `n` dots, in rows of COLS, at the same size wherever it is used. */
function People({ n, label, fill, id }: { n: number; label: string; fill: string; id: string }) {
  const full = Math.floor(n / COLS);
  const rest = n % COLS;
  const rows = full + (rest ? 1 : 0);
  return (
    <svg role="img" aria-label={label} viewBox={`0 0 ${COLS} ${Math.max(rows, 1)}`} className="block w-full">
      <defs>
        <pattern id={id} width="1" height="1" patternUnits="userSpaceOnUse">
          <circle cx="0.5" cy="0.5" r="0.37" fill={fill} />
        </pattern>
      </defs>
      {full > 0 && <rect width={COLS} height={full} fill={`url(#${id})`} />}
      {rest > 0 && <rect y={full} width={rest} height="1" fill={`url(#${id})`} />}
    </svg>
  );
}

/** How many people the human evidence rests on, drawn to the same scale as one large drug trial. */
export function HumanEvidence({ facts }: { facts: ProfileFacts }) {
  const { heading, note, study } = facts.human;
  const people = study === undefined ? undefined : study === null ? 0 : SIZE[study]?.people;
  if (study && !people) throw new Error(`lib/profiles.ts: no size recorded for ${study} in lib/study-meta.ts`);
  if (study && STUDIES.find((s) => s.id === study)!.kind.startsWith("human")) {
    // The heading says "largest", so it must stay true as studies are added.
    const bigger = STUDIES.find(
      (s) => s.kind.startsWith("human") && s.peptides.includes(facts.peptide) && (SIZE[s.id]?.people ?? 0) > people!,
    );
    if (bigger) throw new Error(`lib/profiles.ts: ${bigger.id} is larger than ${study}, the "largest" study shown for ${facts.peptide}`);
  }
  const scale = SIZE[SCALE_STUDY].people!;
  return (
    <section aria-labelledby="people" className="field-band mt-12 py-12">
      <h2 id="people" className="text-3xl font-bold leading-[1.12] sm:text-4xl">
        {heading.replace("{n}", String(people))}
      </h2>
      {people ? (
        <div className="mt-6">
          <People id="dots-here" n={people} fill="var(--field-fg)" label={`${people} dots, one for each person`} />
        </div>
      ) : null}
      <p className="mt-3 max-w-prose text-field-soft [text-wrap:pretty]">{note}</p>
      {people !== undefined && (
        <>
          <div className="mt-8">
            <People id="dots-scale" n={scale} fill="var(--field-dot)" label={`${scale.toLocaleString("en-US")} dots, one for each person in one tirzepatide trial`} />
          </div>
          <p className="mt-3 max-w-prose text-field-soft">
            For scale,{" "}
            <Link href={`/science/${SCALE_STUDY}`} className="underline underline-offset-4">
              one trial of tirzepatide
            </Link>
            , an approved weight-loss drug, had {scale.toLocaleString("en-US")} people.
          </p>
        </>
      )}
    </section>
  );
}
