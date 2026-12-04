import type { Study } from "@/lib/studies";
import { MIX_GROUPS, mixCounts, mixSentence } from "@/lib/study-mix";
export { MIX_GROUPS, mixCounts, mixSentence };
import { Term } from "@/components/term";
import { Waffle } from "@/components/waffle";

/** "What kind of evidence is this?": the study designs, one square per study. */
export function StudyMix({ studies, title = "What kind of evidence is this?" }: { studies: Study[]; title?: string }) {
  if (studies.length === 0) return null;
  return (
    <Waffle
      title={title}
      text={`${mixSentence(studies)}.`}
      groups={mixCounts(studies).map((g) => ({ ...g, label: <Term id={g.term}>{g.label}</Term> }))}
    />
  );
}
