import type { ReactNode } from "react";
import { PhoneClamp } from "@/components/phone-clamp";

export type Tone = "accent" | "warn" | "neutral";

const PILL: Record<Tone, string> = {
  accent: "bg-accent-soft text-accent",
  warn: "bg-warn-soft text-warn",
  neutral: "bg-line text-fg",
};

/** Small uppercase label above a heading. */
export function Eyebrow({ children, className = "text-accent" }: { children: ReactNode; className?: string }) {
  return <p className={`font-mono text-xs font-medium uppercase tracking-[0.02em] sm:text-caption sm:tracking-[0.07em] ${className}`}>{children}</p>;
}

/** A dated caution: "Status checked November 18, 2026". */
export function CautionPill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded-md bg-warn-soft px-2 py-1 font-mono text-caption font-semibold text-warn">{children}</span>
  );
}

/** A short status label. Always carries text, so colour is never the only signal. */
export function Pill({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-caption font-semibold ${PILL[tone]}`}>
      {children}
    </span>
  );
}

const CALLOUT: Record<"accent" | "warn", string> = {
  accent: "bg-accent-soft",
  warn: "bg-warn-soft",
};
const CALLOUT_LABEL: Record<"accent" | "warn", string> = {
  accent: "text-accent",
  warn: "text-warn",
};

/**
 * The one callout style: a tinted block with a small label. Replaces the old left-border box.
 * `label` is visible; pass `srOnlyLabel` to keep it for screen readers only.
 */
export function Callout({
  tone = "accent",
  label,
  as: Heading = "h2",
  children,
  className = "",
}: {
  tone?: "accent" | "warn";
  label?: string;
  as?: "h2" | "h3";
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`rounded-card p-5 sm:p-6 ${CALLOUT[tone]} ${className}`}>
      {label && (
        <Heading
          className={`mb-2 font-mono text-caption !font-medium uppercase !tracking-[0.07em] ${CALLOUT_LABEL[tone]}`}
        >
          {label}
        </Heading>
      )}
      {children}
    </section>
  );
}

/** Section heading with an optional eyebrow and intro, used on overview pages. */
export function SectionHead({
  eyebrow,
  title,
  intro,
}: {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
}) {
  return (
    <>
      {eyebrow && <Eyebrow className="mb-3 text-accent">{eyebrow}</Eyebrow>}
      <h2 className="text-3xl font-bold">{title}</h2>
      {intro && <p className="mt-4 max-w-prose text-soft [text-wrap:pretty]">{intro}</p>}
    </>
  );
}

/** One entry in a list or grid: a white panel. */
export const CARD = "rounded-card border border-line bg-card p-5 sm:p-6";

/** The short answer at the top of guide pages. Its heading is for screen readers, so it stays out of "On this page". */
export function ShortAnswer({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section aria-labelledby="short-answer" className={`${CARD} ${className}`}>
      <h2 id="short-answer" className="sr-only">
        Short answer
      </h2>
      <p aria-hidden className="mb-2 font-mono text-caption font-medium uppercase tracking-[0.07em] text-accent">
        Short answer
      </p>
      <PhoneClamp fade="from-card">{children}</PhoneClamp>
    </section>
  );
}
