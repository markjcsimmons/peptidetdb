import Link from "next/link";
import { KIND_LABEL, PEPTIDE_LABEL, shortCite, type Study } from "@/lib/studies";
import { SIZE } from "@/lib/study-meta";
import { trimText } from "@/lib/format";
import { CARD } from "@/components/ui";

/** One study in a list: what kind of study, how many people, and what it found in a sentence or two. */
export function StudyCard({ study }: { study: Study }) {
  const size = SIZE[study.id];
  return (
    <article className={CARD}>
      <p className="text-caption text-muted">
        <span className="font-medium text-accent">{KIND_LABEL[study.kind]}</span>
        {size ? ` · ${size.people.toLocaleString("en-US")} ${size.people === 1 ? "person" : "people"}` : ""} ·{" "}
        {study.peptides
          .slice(0, 2)
          .map((p) => PEPTIDE_LABEL[p])
          .join(", ")}
        {study.peptides.length > 2 ? ` and ${study.peptides.length - 2} more` : ""}
      </p>
      <h3 className="mt-1.5 font-semibold leading-snug">
        <Link href={`/science/${study.id}`} className="hover:text-accent hover:underline">
          {study.title.replace(/\.$/, "")}
        </Link>
      </h3>
      <p className="mt-1 text-sm text-muted">
        {shortCite(study)} · <em>{study.journal}</em>
      </p>
      <p className="mt-2.5 text-sm text-soft [text-wrap:pretty]">{trimText(study.finding, 260)}</p>
    </article>
  );
}
