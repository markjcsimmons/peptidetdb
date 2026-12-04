import Link from "next/link";
import { GOALS, guideFor } from "@/lib/guides";
import { TOPICS, LEVEL_LABEL, type Level, type TopicRating } from "@/lib/topics";
import type { Topic } from "@/lib/studies";
import { LEVEL_ORDER } from "@/components/evidence-meter";
import { GelLanes } from "@/components/gel-lanes";

/**
 * Columns of the gel, weakest first. "Limited" and "mixed" share one because they differ in kind, not depth, and the
 * last is always empty: it is reserved for large, independent, replicated trials (same rules as the evidence meter).
 */
export const COLUMNS: { label: string; levels: Level[] }[] = [
  { label: "No human trials", levels: ["none"] },
  { label: "Mostly animals", levels: ["preclinical"] },
  { label: "Limited or mixed", levels: ["limited", "mixed"] },
  { label: "Consistent", levels: ["consistent"] },
  { label: "Large, repeated", levels: [] },
];

/** Short lane names. Typed by topic, so a new topic must be named here. Safety is not a benefit, so it has no lane. */
const LANE: Record<Exclude<Topic, "safety">, string> = {
  weight: "Weight loss",
  skin: "Skin",
  muscle: "Muscle",
  joints: "Joints",
  brain: "Sleep and brain",
  gut: "Gut",
  hair: "Hair",
  immune: "Immune system",
  "womens-health": "Women’s health",
  "mens-health": "Men’s health",
  "blood-pressure": "Blood pressure",
  longevity: "Ageing",
  eye: "Eyes",
  "oral-peptides": "Taken by mouth",
};

const topics = Object.keys(LANE) as Exclude<Topic, "safety">[];
const rated = topics.flatMap((t) => TOPICS[t].ratings).filter((r) => r.level !== "unassessed");

/** Every benefit rating on the site, for headlines. */
export const RATED = { uses: rated.length, consistent: rated.filter((r) => r.level === "consistent").length };

/** One lane's bands, grouped into the five columns. Decorative: the text beside it says the same thing. */
export function GelBands({ ratings, className = "bg-band" }: { ratings: Pick<TopicRating, "level">[]; className?: string }) {
  return (
    <>
      {COLUMNS.map((c) => (
        <span key={c.label} aria-hidden className="flex h-[1.3em] min-w-0 gap-[3px] max-sm:gap-[2px]">
          {ratings
            .filter((r) => c.levels.includes(r.level))
            .map((_, i) => (
              <span key={i} className={`max-w-2 flex-1 rounded-sm ${className}`} />
            ))}
        </span>
      ))}
    </>
  );
}

/** The home page's evidence picture: a lane per goal, a band per rated use, and the chosen lane's uses in words. */
export function EvidenceGel({ initial = "joints" }: { initial?: Topic }) {
  return (
    <GelLanes
      initial={initial}
      head={COLUMNS.map((c) => c.label)}
      lanes={topics.map((t) => {
        const ratings = [...TOPICS[t].ratings].sort((a, b) => LEVEL_ORDER.indexOf(a.level) - LEVEL_ORDER.indexOf(b.level));
        return {
          id: t,
          name: LANE[t],
          bands: <GelBands ratings={ratings} />,
          panel: (
            <>
              <h3 className="text-3xl font-bold leading-tight max-lg:[[data-js]_&]:sr-only">{LANE[t]}</h3>
              <ul className="lg:mt-2">
                {ratings.map((r) => (
                  <li key={r.subject} className="border-b border-line py-2 leading-snug">
                    {r.subject}
                    <span className="sr-only">: </span>
                    <span className="block text-sm text-muted">{LEVEL_LABEL[r.level]}</span>
                  </li>
                ))}
              </ul>
              <ul className="mt-2">
                {GOALS.filter((g) => g.topic === t).map((g) => (
                  <li key={g.id}>
                    <Link href={g.guide} className="link-solo font-semibold">
                      {guideFor(g.guide).title}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href={`/science/topics/${t}`} className="link-solo">
                    The studies behind these ratings
                  </Link>
                </li>
              </ul>
            </>
          ),
        };
      })}
    />
  );
}
