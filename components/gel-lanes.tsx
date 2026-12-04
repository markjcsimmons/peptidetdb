"use client";

import { Fragment, useState, type ReactNode } from "react";

type Lane = { id: string; name: string; bands: ReactNode; panel: ReactNode };

/**
 * Lane buttons and their lists. Every list is in the HTML (and the markdown version); CSS in app/globals.css shows the
 * chosen one beside the gel on wide screens and under its lane on small ones.
 */
export function GelLanes({ lanes, head, initial }: { lanes: Lane[]; head: string[]; initial: string }) {
  const [on, setOn] = useState<string | null>(initial);
  const pick = (id: string) =>
    // On small screens the list opens in place, so a second tap closes it. Beside the gel there is always one open.
    setOn((cur) => (cur === id && !window.matchMedia("(min-width: 1024px)").matches ? null : id));
  return (
    <div className="gel" style={{ gridTemplateRows: `repeat(${lanes.length + 1}, auto) 1fr` }}>
      <div aria-hidden data-md-skip className="gel-row gel-head items-end bg-gel px-3 pb-2 pt-3 text-caption leading-tight">
        <span />
        {head.map((h) => (
          <span key={h}>{h}</span>
        ))}
      </div>
      {lanes.map((l) => (
        <Fragment key={l.id}>
          <button
            type="button"
            aria-expanded={on === l.id}
            aria-controls={`gel-${l.id}`}
            onClick={() => pick(l.id)}
            className={`gel-row min-h-11 w-full border-t border-bg px-3 text-left lg:min-h-10 ${
              on === l.id ? "bg-gel-on font-semibold" : "bg-gel hover:bg-gel-on"
            }`}
          >
            <span className="leading-tight">{l.name}</span>
            {l.bands}
          </button>
          <div id={`gel-${l.id}`} data-on={on === l.id ? "" : undefined} className="gel-panel max-lg:px-3 max-lg:pb-5 max-lg:pt-1">
            {l.panel}
          </div>
        </Fragment>
      ))}
    </div>
  );
}
