import Link from "next/link";
import { LEVEL_LABEL, TOPICS, TOPIC_SLUGS, type Level, type TopicRating } from "@/lib/topics";
import { LEVEL_ORDER } from "@/components/evidence-meter";

/**
 * Wherever several rated uses are shown together, each use is one dot and a stronger colour means stronger human evidence.
 * "Mixed" and "limited" share a shade because they differ in kind, not depth. Uses we have not assessed get no dot.
 * Always decorative: the words or counts beside the dots say the same thing.
 */
export const STEPS: { label: string; levels: Level[]; dot: string }[] = [
  { label: "Consistent human trials", levels: ["consistent"], dot: "bg-accent" },
  { label: "Mixed or limited trials", levels: ["mixed", "limited"], dot: "bg-mix-controlled" },
  { label: "Mostly animal studies", levels: ["preclinical"], dot: "bg-mix-uncontrolled" },
  { label: "No human trials found", levels: ["none"], dot: "border-[1.5px] border-mix-controlled" },
];

export const DOT = "inline-block h-2 w-2 shrink-0 rounded-full sm:h-2.5 sm:w-2.5";

/** Every benefit rating on the site (safety is not a benefit, so it is left out). */
export const ALL = TOPIC_SLUGS.filter((t) => TOPICS[t].measures === "benefit").flatMap((t) => TOPICS[t].ratings);
export const COUNTS = STEPS.map((s) => ({ ...s, n: ALL.filter((r) => s.levels.includes(r.level)).length }));
export const RATED = { uses: COUNTS.reduce((n, c) => n + c.n, 0), consistent: COUNTS[0].n };

export function EvidenceDots({ ratings }: { ratings: Pick<TopicRating, "level">[] }) {
  const sorted = ratings.map((r) => r.level).sort((a, b) => LEVEL_ORDER.indexOf(a) - LEVEL_ORDER.indexOf(b));
  return (
    <span aria-hidden className="flex flex-wrap gap-1">
      {sorted.map((level, i) => {
        const step = STEPS.find((s) => s.levels.includes(level));
        return step ? <span key={i} title={LEVEL_LABEL[level]} className={`${DOT} ${step.dot}`} /> : null;
      })}
    </span>
  );
}

/** One row of the goal, topic and most-searched lists: a name, and a dot per rated use. */
export function DotRow({ href, name, ratings }: { href: string; name: string; ratings: Pick<TopicRating, "level">[] }) {
  const rated = ratings.filter((r) => r.level !== "unassessed");
  const good = rated.filter((r) => r.level === "consistent").length;
  return (
    <li className="border-t border-line">
      <Link href={href} className="group flex min-h-10 items-center gap-3 py-1.5 max-sm:min-h-11">
        <span className="min-w-0 flex-1 leading-snug">
          <span className="font-medium group-hover:text-accent group-hover:underline">{name}</span>
          <span className="sr-only">: </span>
        </span>
        {rated.length ? (
          <>
            <span className="w-[8.8rem] shrink-0 sm:w-[10.3rem]">
              <EvidenceDots ratings={rated} />
            </span>
            <span className="sr-only">
              {good} of {rated.length} rated uses {good === 1 ? "has" : "have"} consistent human trials
            </span>
          </>
        ) : (
          <span className="text-sm text-muted">Not rated</span>
        )}
      </Link>
    </li>
  );
}
