import type { Level } from "@/lib/topics";
import { COLUMNS } from "@/components/evidence-gel";

export type GelRow = {
  name: string;
  href: string;
  /** One band each. Usually one; several when the row covers several rated uses. */
  levels: Level[];
  /** The ratings in words, always shown under the name. */
  text: string;
  /** Shown in front of the name on ranked lists; defaults to the row's position. */
  rank?: string;
};

/** Where a row's ratings sit on the five steps. Decorative: the words are beside the name. */
function Lane({ levels, ticks }: { levels: Level[]; ticks: boolean }) {
  return (
    <span aria-hidden className="grid grid-cols-5 gap-1 max-sm:mt-2 max-sm:max-w-60 sm:gap-2">
      {COLUMNS.map((c) => {
        const hits = levels.filter((l) => c.levels.includes(l));
        return (
          <span key={c.label} className={`flex h-2 gap-0.5 sm:h-5 ${hits.length ? "" : "rounded-sm max-sm:bg-gel-on"}`}>
            {hits.map((_, i) => (
              <span key={i} className={`flex-1 rounded-sm bg-band ${ticks ? "max-w-2" : ""}`} />
            ))}
          </span>
        );
      })}
    </span>
  );
}

/**
 * Ratings drawn as bands on the same five columns as the home page's gel, so a list in order of evidence
 * reads as a staircase. `ranked` numbers the rows. On phones each band sits under its name and the column names go.
 */
export function GelTable({ rows, ranked = false, id }: { rows: GelRow[]; ranked?: boolean; id?: string }) {
  // One band per row fills its column; once any row has several, all bands are narrow so they can be counted and compared.
  const ticks = rows.some((r) => r.levels.length > 1);
  const List = ranked ? "ol" : "ul";
  const cols = ranked
    ? "grid-cols-[1.5rem_minmax(0,1fr)] sm:grid-cols-[1.75rem_minmax(0,1fr)_22rem]"
    : "grid-cols-1 sm:grid-cols-[minmax(0,1fr)_22rem]";
  return (
    <div id={id} className="mt-8 scroll-mt-6">
      <div
        aria-hidden
        data-md-skip
        className={`hidden items-end gap-x-3 bg-gel px-4 pb-2 pt-3 text-caption leading-tight sm:grid ${cols}`}
      >
        <span className={ranked ? "col-span-2" : ""} />
        <span className="grid grid-cols-5 gap-2">
          {COLUMNS.map((c) => (
            <span key={c.label}>{c.label}</span>
          ))}
        </span>
      </div>
      <List>
        {rows.map((r, i) => (
          <li
            key={r.name}
            className={`relative grid items-center gap-x-3 border-t border-bg bg-gel px-4 py-3 focus-within:bg-gel-on hover:bg-gel-on ${cols}`}
          >
            {ranked && (
              <span aria-hidden data-md-skip className="self-start font-heading text-xl leading-tight">
                {r.rank ?? i + 1}
              </span>
            )}
            <span className="min-w-0 leading-snug">
              {/* The link covers the whole row. */}
              <a href={r.href} className="font-semibold after:absolute after:inset-0">
                {r.name}
              </a>
              <span className="sr-only">: </span>
              <span className="mt-0.5 block text-sm text-soft">{r.text}</span>
            </span>
            <span className={ranked ? "max-sm:col-start-2" : ""}>
              <Lane levels={r.levels} ticks={ticks} />
            </span>
          </li>
        ))}
      </List>
    </div>
  );
}
