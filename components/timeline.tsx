import type { ReactNode } from "react";

export type TimelineItem = { key: string; date: string; body: ReactNode; now?: boolean };

/** Longer dated entries down a rail (legal page). */
export function VerticalTimeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="relative ml-2 border-l-2 border-track">
      {items.map((e) => (
        <li key={e.key} className="relative pb-8 pl-8 last:pb-0">
          <span
            aria-hidden="true"
            className={`absolute -left-[9px] top-1 h-4 w-4 rounded-full border-2 border-bg ${e.now ? "bg-accent" : "bg-muted"}`}
          />
          <p className={`text-sm font-semibold ${e.now ? "text-accent" : "text-muted"}`}>{e.date}</p>
          <div className="mt-1.5 max-w-prose">{e.body}</div>
        </li>
      ))}
    </ol>
  );
}
