import type { StudyKind } from "@/lib/studies";

/** The same five rungs as the ladder on /peptides/how-peptides-work, weakest to strongest. */
const RUNGS = ["Cells in a dish", "Animals", "Small human report", "Controlled human trial", "Pooled analysis"];

const RUNG_OF: Record<StudyKind, number | null> = {
  "in-vitro": 0,
  animal: 1,
  "human-uncontrolled": 2,
  "human-controlled": 3,
  "meta-analysis": 4,
  "systematic-review": 4,
  review: null,
  "lab-analysis": null,
};

/** Shows where a study design sits on the ladder of evidence. A review is not on it: it generates no data. */
export function EvidenceRung({ kind }: { kind: StudyKind }) {
  const at = RUNG_OF[kind];
  const off = kind === "lab-analysis" ? "a laboratory analysis tests a product or method, not a treatment" : "a review summarises other studies";
  return (
    <div data-noprint>
      <p className="text-sm text-muted">Where this kind of study sits</p>
      <ol className="mt-2 text-sm" aria-label={at === null ? `Not on the ladder: ${off}` : `Rung ${at + 1} of 5: ${RUNGS[at]}`}>
        {RUNGS.map((r, i) => ({ r, i }))
          .reverse()
          .map(({ r, i }) => (
            <li key={r} className={`flex items-center gap-2.5 py-0.5 ${i === at ? "font-semibold text-accent" : "text-muted"}`}>
              <span aria-hidden className={`h-2 w-2 shrink-0 rounded-full ${i === at ? "bg-accent" : "bg-line"}`} />
              {r}
              {i === at && <span className="sr-only"> (this study)</span>}
            </li>
          ))}
      </ol>
      {at === null && (
        <p className="mt-3 text-sm text-soft">
          {kind === "lab-analysis"
            ? "This is a laboratory analysis: it tests what a product contains or how to detect it, not whether it works in people, so it is not placed on the ladder."
            : "This is a review: it summarises other people's work and generates no new data, so it is not placed on the ladder."}
        </p>
      )}
    </div>
  );
}
