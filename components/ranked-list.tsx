import type { ReactNode } from "react";
import { LEVEL_LABEL, type Level } from "@/lib/topics";
import { RatingBadge } from "@/components/evidence-meter";
import { GelTable } from "@/components/gel-table";

/** How an option is taken. Set only where the page itself makes the route plain; omit it otherwise. */
export type Route = "oral" | "topical" | "eye" | "injected" | "nasal";

export const ROUTE_LABEL: Record<Route, string> = {
  oral: "By mouth",
  topical: "On the skin",
  eye: "Eye drops",
  injected: "Injected",
  nasal: "Nasal",
};

export type RankedOption = {
  name: string;
  level: Level;
  routes?: Route[];
  shows: ReactNode;
  notShown: ReactNode;
  /** An optional extra paragraph, e.g. safety and product testing on the oral peptides page. */
  extra?: { label: string; body: ReactNode };
};

/** Ranks must never go up the scale as the list goes down (a mis-ordered list would contradict its ratings). */
function checkOrder(options: RankedOption[]) {
  const order: Level[] = ["consistent", "mixed", "limited", "preclinical", "none", "unassessed"];
  const step = (l: Level) => (l === "mixed" ? order.indexOf("limited") : order.indexOf(l));
  options.forEach((o, i) => {
    if (i > 0 && step(o.level) < step(options[i - 1].level)) {
      throw new Error(`RankedList: "${o.name}" is rated higher than the option ranked above it`);
    }
  });
}

const taken = (o: RankedOption) => o.routes?.map((r) => ROUTE_LABEL[r]).join(", ");

/**
 * The ranking itself, straight after the short answer so it is on the first screen; each row links to its entry in
 * `<RankedCards>` further down. Options must already be in ranked order; the page checks each level against its topic
 * page, so this component only draws them.
 */
export function RankedTable({ options, methodHref = "#how-this-ranking-works" }: { options: RankedOption[]; methodHref?: string }) {
  checkOrder(options);
  // Neighbours with the same level are a tie: same rating, so the order between them is our judgement.
  const tied = (i: number) => [options[i - 1], options[i + 1]].some((n) => n?.level === options[i].level);

  return (
    <>
      <GelTable
        id="at-a-glance"
        ranked
        rows={options.map((o, i) => ({
          name: o.name,
          href: `#rank-${i + 1}`,
          levels: [o.level],
          text: [LEVEL_LABEL[o.level] + (tied(i) ? ", tied" : ""), taken(o)].filter(Boolean).join(" · "),
        }))}
      />
      <p className="mt-3 max-w-prose text-sm text-muted [text-wrap:pretty]">
        Ordered by how strong the human evidence is, not by how big the benefit is.
        {options.some((_, i) => tied(i)) && <> Tied options share the same rating; their order is our judgement.</>}{" "}
        <a href={methodHref} className="link">
          How this ranking works
        </a>
      </p>
    </>
  );
}

/** One entry per option, in ranked order, with what the studies show and do not show. Pair it with `<RankedTable>`. */
export function RankedCards({ options }: { options: RankedOption[] }) {
  checkOrder(options);
  return (
    <ol className="mt-8">
      {options.map((o, i) => (
        <li
          key={o.name}
          id={`rank-${i + 1}`}
          className="grid scroll-mt-6 gap-x-4 border-t border-line py-8 first:border-t-0 first:pt-0 sm:grid-cols-[3rem_minmax(0,1fr)]"
        >
          <span aria-hidden className="font-heading text-4xl leading-none text-accent max-sm:mb-2">
            {i + 1}
          </span>
          <div className="min-w-0">
            <h3 className="text-2xl font-bold leading-tight [text-wrap:balance]">
              <span className="sr-only">Rank {i + 1}: </span>
              {o.name}
            </h3>
            <div className="mt-3 flex flex-wrap items-end gap-x-6 gap-y-2">
              <RatingBadge level={o.level} measures="benefit" />
              {o.routes?.length ? (
                <span className="text-sm text-muted">
                  <span className="sr-only">Taken: </span>
                  {taken(o)}
                </span>
              ) : null}
            </div>
            <div className="mt-5 grid gap-x-8 gap-y-5 md:grid-cols-2">
              <div>
                <h4 className="font-semibold text-accent">What the studies show</h4>
                <p className="mt-1 text-soft [text-wrap:pretty]">{o.shows}</p>
              </div>
              <div>
                <h4 className="font-semibold text-warn">What they do not show</h4>
                <p className="mt-1 text-soft [text-wrap:pretty]">{o.notShown}</p>
              </div>
            </div>
            {o.extra && (
              <p className="mt-5 max-w-prose text-soft [text-wrap:pretty]">
                <strong className="text-fg">{o.extra.label}</strong> {o.extra.body}
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
