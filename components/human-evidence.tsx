import Link from "next/link";
import { CARD } from "@/components/ui";
import type { ProfileFacts } from "@/lib/profiles";
import { SIZE } from "@/lib/study-meta";
import { STUDIES } from "@/lib/studies";

/** The yardstick: one large trial of an approved peptide drug (tirzepatide, SURMOUNT-1). */
const SCALE_STUDY = "jastreboff-2022";
/** Dots in a full row. */
const COLS = 127;

/** `n` people as `n` dots, in rows of COLS, at the same size wherever it is used. */
function People({ n, fill, id }: { n: number; fill: string; id: string }) {
  const full = Math.floor(n / COLS);
  const rest = n % COLS;
  const rows = full + (rest ? 1 : 0);
  return (
    <svg aria-hidden viewBox={`0 0 ${COLS} ${Math.max(rows, 1)}`} className="block w-full">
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
export function HumanEvidence({ facts, name }: { facts: ProfileFacts; name: string }) {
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
  const count = (n: number) => <span className="whitespace-nowrap font-mono text-sm font-semibold">{n.toLocaleString("en-US")} people</span>;
  return (
    <section aria-labelledby="people" className={`${CARD} mt-10 sm:!p-8`}>
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-3">
        <h2 id="people" className="max-w-[24ch] text-section font-bold">
          {heading.replace("{n}", String(people))}
        </h2>
        <p className="max-w-[46ch] text-sm text-muted [text-wrap:pretty]">{note}</p>
      </div>
      {people ? (
        <div className="mt-7">
          <p className="mb-2 flex flex-wrap justify-between gap-x-4">
            <span className="font-bold">{name}</span> {count(people)}
          </p>
          <People id="dots-here" n={people} fill="var(--tier-1)" />
        </div>
      ) : null}
      {people !== undefined && (
        <div className="mt-7 text-soft">
          <p className="mb-2 flex flex-wrap justify-between gap-x-4">
            <span>
              For scale,{" "}
              <Link href={`/science/${SCALE_STUDY}`} className="link">
                one trial of tirzepatide
              </Link>
              , an approved weight-loss drug
            </span>{" "}
            {count(scale)}
          </p>
          <People id="dots-scale" n={scale} fill="var(--track)" />
          <p className="mt-3 text-sm text-muted">One dot per person.</p>
        </div>
      )}
    </section>
  );
}
