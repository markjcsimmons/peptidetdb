import { EvidenceMeter } from "@/components/evidence-meter";
import { EvidenceDots } from "@/components/evidence-dots";
import type { Level } from "@/lib/topics";

export type EvidenceRow = {
  name: string;
  href: string;
  /** Usually one; several when the row covers several rated uses. */
  levels: Level[];
  /** The ratings in words, always shown under the name. */
  text: string;
  /** Shown in front of the name on ranked lists; defaults to the row's position. */
  rank?: string;
};

/**
 * A panel of rated things, one per row: name and rating in words on the left, the rating drawn on the right (a meter
 * for one rating, a dot per use for several). `ranked` numbers the rows. There is no header row to line up, so it
 * holds at any width and text size.
 */
export function EvidenceList({ rows, ranked = false, id }: { rows: EvidenceRow[]; ranked?: boolean; id?: string }) {
  const List = ranked ? "ol" : "ul";
  // Once any row shows dots, every row keeps the same width so they line up.
  const dots = rows.some((r) => r.levels.length > 1);
  return (
    <List id={id} className="mt-8 scroll-mt-6 overflow-hidden rounded-card border border-line bg-card">
      {rows.map((r, i) => (
        <li
          key={r.name}
          className="relative flex items-start gap-x-4 border-t border-line px-4 py-3.5 first:border-t-0 focus-within:bg-accent-soft hover:bg-accent-soft sm:items-center sm:px-5"
        >
          {ranked && (
            <span aria-hidden data-md-skip className="w-5 shrink-0 text-right tabular-nums text-muted">
              {r.rank ?? i + 1}
            </span>
          )}
          <span className="min-w-0 flex-1 leading-snug">
            {/* The link covers the whole row. */}
            <a href={r.href} className="font-medium after:absolute after:inset-0">
              {r.name}
            </a>
            <span className="sr-only">: </span>
            <span className="mt-0.5 block text-sm text-muted">{r.text}</span>
          </span>
          <span className={`mt-1.5 shrink-0 sm:mt-0 ${dots ? "w-[5.5rem] sm:w-[8.75rem]" : ""}`}>
            {r.levels.length > 1 ? (
              <EvidenceDots ratings={r.levels.map((level) => ({ level }))} />
            ) : r.levels[0] ? (
              <EvidenceMeter level={r.levels[0]} size="sm" labelled={false} />
            ) : null}
          </span>
        </li>
      ))}
    </List>
  );
}
