"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";

export type GoalItem = { id: string; href: string; name: string; good: number; total: number; dots: ReactNode };

const ORDERS = [
  { id: "listed", label: "As listed" },
  { id: "strength", label: "Strongest evidence first" },
] as const;

/** Every goal as a tile: a dot per rated use, and how many have consistent human trials. `children` is the heading. */
export function GoalGrid({ goals, children }: { goals: GoalItem[]; children: ReactNode }) {
  const [order, setOrder] = useState<(typeof ORDERS)[number]["id"]>("listed");
  const shown =
    order === "listed" ? goals : [...goals].sort((a, b) => b.good / b.total - a.good / a.total || b.good - a.good);
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        <div>{children}</div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2" data-md-skip>
          <div role="group" aria-label="Sort goals" className="flex gap-1 rounded-tile bg-line p-1">
            {ORDERS.map((o) => (
              <button
                key={o.id}
                type="button"
                aria-pressed={order === o.id}
                onClick={() => setOrder(o.id)}
                className={`min-h-11 rounded-[7px] px-3.5 text-sm ${order === o.id ? "bg-card font-semibold shadow-sm" : "font-medium text-soft hover:text-fg"}`}
              >
                {o.label}
              </button>
            ))}
          </div>
          <Link href="/peptides/by-goal" className="link-solo text-sm font-semibold">
            Compare all goals
          </Link>
        </div>
      </div>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(min(15.5rem,100%),1fr))]">
        {shown.map((g) => (
          <li key={g.id}>
            <Link
              href={g.href}
              className="lift flex h-full flex-col gap-3 rounded-card border border-line bg-card p-4 sm:min-h-32 sm:p-5"
            >
              <span className="flex items-start justify-between gap-3">
                <span className="text-lg font-bold leading-tight tracking-[-0.01em]">{g.name}</span>
                <svg
                  aria-hidden
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-0.5 shrink-0 text-muted max-sm:hidden"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
              {g.dots}
              <span className="mt-auto text-sm leading-snug text-muted">
                <span className="sr-only">: </span>
                <span className="font-mono font-semibold text-fg">
                  {g.good} of {g.total}
                </span>{" "}
                with consistent human trials
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
