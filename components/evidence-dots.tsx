import Link from "next/link";
import { LEVEL_LABEL, TOPICS, TOPIC_SLUGS, type Level, type TopicRating } from "@/lib/topics";
import { LEVEL_ORDER } from "@/components/evidence-meter";
import { TIERS, tierOf, type Tier } from "@/lib/evidence-tier";

const DOT_SIZE = { sm: "h-2.5 w-2.5", md: "h-3 w-3", lg: "h-3.5 w-3.5 sm:h-4 sm:w-4" };
export type DotSize = keyof typeof DOT_SIZE;

/**
 * One dot in a tier's colour: the stronger the colour, the stronger the human evidence. Always decorative: the words or
 * counts beside it say the same thing.
 */
export function EvidenceDot({ tier, size = "md", title }: { tier: Tier; size?: DotSize; title?: string }) {
  return <span aria-hidden title={title} className={`inline-block shrink-0 rounded-full ${DOT_SIZE[size]} ${tier.dot}`} />;
}

/** A tier in words, on its own colour. */
export function EvidencePill({ tier, children }: { tier: Tier; children?: React.ReactNode }) {
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold ${tier.pill}`}>{children ?? tier.label}</span>
  );
}

/** Every benefit rating on the site (safety is not a benefit, so it is left out). */
export const ALL = TOPIC_SLUGS.filter((t) => TOPICS[t].measures === "benefit").flatMap((t) => TOPICS[t].ratings);
export const COUNTS = TIERS.map((s) => ({ ...s, n: ALL.filter((r) => s.levels.includes(r.level)).length }));
export const RATED = { uses: COUNTS.reduce((n, c) => n + c.n, 0), consistent: COUNTS[0].n };

/** A dot per rated use, strongest first. */
export function EvidenceDots({ ratings, size = "sm" }: { ratings: Pick<TopicRating, "level">[]; size?: DotSize }) {
  const sorted: Level[] = ratings.map((r) => r.level).sort((x, y) => LEVEL_ORDER.indexOf(x) - LEVEL_ORDER.indexOf(y));
  return (
    <span aria-hidden className={`flex flex-wrap ${size === "lg" ? "gap-1.5" : "gap-1"}`}>
      {sorted.map((level, i) => {
        const tier = tierOf(level);
        return tier ? <EvidenceDot key={i} tier={tier} size={size} title={LEVEL_LABEL[level]} /> : null;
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
