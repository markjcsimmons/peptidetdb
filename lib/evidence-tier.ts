import type { Level } from "@/lib/topics";

/**
 * The one colour scale for how strong the human evidence is. Every dot, pill, meter, legend and chart of ratings reads
 * it, so a colour means the same thing everywhere. "Mixed" and "limited" share a tier because they differ in kind, not
 * depth. Uses we have not assessed have no tier. The colours live in app/globals.css (--tier-1 to --tier-4).
 */
export type Tier = {
  label: string;
  levels: Level[];
  /** Classes for a dot or a filled bar. */
  dot: string;
  pill: string;
};

export const TIERS: Tier[] = [
  { label: "Consistent human trials", levels: ["consistent"], dot: "bg-tier-1", pill: "bg-accent text-on-accent" },
  { label: "Mixed or limited trials", levels: ["mixed", "limited"], dot: "bg-tier-2", pill: "bg-tier-2-soft text-tier-2-ink" },
  { label: "Mostly animal studies", levels: ["preclinical"], dot: "bg-tier-3", pill: "bg-warn-soft text-warn" },
  { label: "No human trials found", levels: ["none"], dot: "border-2 border-tier-4", pill: "border border-tier-4 bg-card text-soft" },
];

export const tierOf = (level: Level): Tier | undefined => TIERS.find((t) => t.levels.includes(level));
