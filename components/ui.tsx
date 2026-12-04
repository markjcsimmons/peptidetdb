import type { ReactNode } from "react";
import { PhoneClamp } from "@/components/phone-clamp";

export type Tone = "accent" | "warn" | "neutral";

const PILL: Record<Tone, string> = {
  accent: "bg-accent-soft text-accent",
  warn: "bg-warn-soft text-warn",
  neutral: "bg-line text-fg",
};

/** A short status label. Always carries text, so colour is never the only signal. */
export function Pill({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-0.5 text-caption font-semibold ${PILL[tone]}`}>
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
    <section className={`rounded-card px-6 py-6 sm:px-8 ${CALLOUT[tone]} ${className}`}>
      {label && (
        <Heading
          className={`mb-2 text-caption font-semibold [font-family:var(--font-body)] ${CALLOUT_LABEL[tone]}`}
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
      {eyebrow && <p className="mb-3 text-caption font-semibold text-accent">{eyebrow}</p>}
      <h2 className="text-3xl font-bold leading-[1.12] sm:text-4xl">{title}</h2>
      {intro && <p className="mt-4 max-w-prose text-soft [text-wrap:pretty]">{intro}</p>}
    </>
  );
}

/** One entry in a list or grid: a rule above it, no box. */
export const CARD = "border-t border-line pb-4 pt-5";

/** The short answer at the top of guide pages, set like a profile's: large serif text straight on the page. */
export function ShortAnswer({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section aria-labelledby="short-answer" className={className}>
      <h2 id="short-answer" className="sr-only">
        Short answer
      </h2>
      <div className="font-heading">
        <PhoneClamp fade="from-bg">{children}</PhoneClamp>
      </div>
    </section>
  );
}
