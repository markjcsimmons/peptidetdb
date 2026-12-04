import type { ReactNode } from "react";

/** One square per study, coloured by group, with a counted legend. `text` says the same thing in words. */
export function Waffle({ title, text, groups }: { title?: string; text: string; groups: { key: string; fill: string; n: number; label: ReactNode }[] }) {
  return (
    <figure className="m-0">
      {title && <figcaption className="text-sm font-bold">{title}</figcaption>}
      <div role="img" aria-label={text} data-md-text={text} className="mt-3 flex flex-wrap gap-1">
        {groups.flatMap((g) =>
          Array.from({ length: g.n }, (_, i) => (
            <span key={`${g.key}-${i}`} className="h-5 w-5 rounded-[4px]" style={{ background: g.fill }} />
          )),
        )}
      </div>
      {/* Legend: the text version above already carries the counts, so the markdown skips this. */}
      <ul data-md-skip className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(min(14rem,100%),1fr))] gap-x-6 gap-y-1.5 text-sm">
        {groups.map((g) => (
          <li key={g.key} className={`flex items-start gap-2.5 leading-snug ${g.n === 0 ? "text-muted" : "text-soft"}`}>
            <span aria-hidden className="mt-1 h-3 w-3 shrink-0 rounded-[3px]" style={{ background: g.fill }} />
            <span className="flex-1">{g.label}</span>{" "}
            <span className="font-mono font-semibold text-fg">{g.n}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
