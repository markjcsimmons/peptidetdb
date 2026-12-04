import Link from "next/link";
import { LEVEL_LABEL, TOPICS, type Level, type TopicPage } from "@/lib/topics";
import type { Topic } from "@/lib/studies";
import { LEVEL_ORDER, RatingBadge } from "@/components/evidence-meter";
import { GelTable } from "@/components/gel-table";

/**
 * A topic page's ratings at a glance, each linking to its full entry. Benefit ratings sit on the gel's five columns;
 * safety ratings are words only (see RatingBadge).
 */
export function RatingsTable({ rows, measures }: { rows: { subject: string; level: Level; href: string }[]; measures: TopicPage["measures"] }) {
  // Strongest first, so the bands step down; each link carries its own anchor, so the entries below keep their order.
  const sorted = [...rows].sort((a, b) => LEVEL_ORDER.indexOf(a.level) - LEVEL_ORDER.indexOf(b.level));
  if (measures !== "safety") return <GelTable rows={sorted.map((r) => ({ name: r.subject, href: r.href, levels: [r.level], text: LEVEL_LABEL[r.level] }))} />;
  return (
    <ul className="mt-8 border-b border-line">
      {rows.map((r) => (
        <li key={r.subject} className="flex flex-col items-start gap-x-6 gap-y-2 border-t border-line py-3 sm:flex-row sm:justify-between">
          <a href={r.href} className="link font-medium">
            {r.subject}
          </a>
          <span className="sr-only">: </span>
          <span className="shrink-0">
            <RatingBadge level={r.level} measures="safety" />
          </span>
        </li>
      ))}
    </ul>
  );
}

/**
 * "At a glance" for a goal page that is written as sections rather than a ranked list (muscle growth, weight loss):
 * every rating in the page's evidence topic, strongest first ("not yet assessed" last), each linking to the rating on
 * the topic page. Placed straight after the short answer so the answer is on the first screen.
 */
export function TopicGlance({ topic }: { topic: Topic }) {
  const t = TOPICS[topic];
  const rows = t.ratings
    .map((r, i) => ({ subject: r.subject, level: r.level, href: `/science/topics/${topic}#rating-${i + 1}` }))
    .sort((a, b) => LEVEL_ORDER.indexOf(a.level) - LEVEL_ORDER.indexOf(b.level));
  for (const r of rows) {
    // A rating naming Pürblack would need the disclosure note on the page.
    if (/p[uü]rblack/i.test(r.subject)) throw new Error(`TopicGlance(${topic}) would show a Pürblack rating`);
  }
  return (
    <>
      <RatingsTable rows={rows} measures={t.measures} />
      <p className="mt-3 max-w-prose text-sm text-muted [text-wrap:pretty]">
        Strongest human evidence first, from the evidence page{" "}
        <Link href={`/science/topics/${topic}`} className="link">
          {t.title}
        </Link>
        . A rating is about how strong the evidence is, not how big the effect is. Each row links to its rating and the studies behind it.
      </p>
    </>
  );
}
