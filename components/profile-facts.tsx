import { TOPICS } from "@/lib/topics";
import { PEPTIDE_STATUS, STATUS_LABEL } from "@/lib/peptide-status";
import { Term } from "@/components/term";

/** A rating on a topic page, looked up by its subject so the level stays current. */
export function rating(topic: keyof typeof TOPICS, subject: string) {
  const r = TOPICS[topic].ratings.find((x) => x.subject === subject);
  if (!r) throw new Error(`lib/profiles.ts: "${subject}" is not a rating on the ${topic} topic page`);
  return r;
}

/** Wrap regulatory terms in a status line with their glossary pop-ups. */
const TERMS: [RegExp, string][] = [
  [/503A/, "503a"],
  [/503B/, "503b"],
  [/Category 2/, "category-2"],
];
export function withTerms(text: string) {
  const re = new RegExp(`(${TERMS.map(([r]) => r.source).join("|")})`);
  return text.split(re).map((part, i) => {
    const hit = TERMS.find(([r]) => r.test(part) && part.match(r)?.[0] === part);
    return hit ? (
      <Term key={i} id={hit[1]}>
        {part}
      </Term>
    ) : (
      part
    );
  });
}


/** Short status label with its source, from lib/peptide-status.ts. */
export function StatusChip({ peptide }: { peptide: keyof typeof PEPTIDE_STATUS }) {
  const st = PEPTIDE_STATUS[peptide];
  const tone = st.kind === "approved" ? "bg-accent-soft text-accent" : st.kind === "fda-risk-list" ? "bg-warn-soft text-warn" : "bg-line text-fg";
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-0.5 text-caption font-semibold ${tone}`}>{STATUS_LABEL[st.kind]}</span>
  );
}
