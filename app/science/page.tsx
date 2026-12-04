import type { Metadata } from "next";
import Link from "next/link";
import { STUDIES, TOPIC_LABEL } from "@/lib/studies";
import { TOPICS, TOPIC_SLUGS } from "@/lib/topics";
import { DotRow } from "@/components/evidence-dots";
import { StudyExplorer } from "@/components/study-explorer";
import { JsonLd } from "@/components/json-ld";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Peptide studies: what the research shows",
  description:
    "Plain-language summaries of the human trials, meta-analyses and reviews on peptides, with what each study cannot show and who funded it.",
  alternates: { canonical: "/science" },
};

export default function SciencePage() {
  return (
    <div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Peptide studies",
          description: SITE.description,
          url: `${SITE.url}/science`,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: STUDIES.map((s, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: `${SITE.url}/science/${s.id}`,
              name: s.title.replace(/\.$/, ""),
            })),
          },
        }}
      />
      <h1 className="text-4xl font-bold">Peptide studies</h1>
      <p className="mt-2 max-w-prose text-soft [text-wrap:pretty]">
        {STUDIES.length} studies in plain language. Each summary is written from the study&apos;s own abstract and says what it
        found, what it cannot show, and who funded it.
      </p>

      <section className="mt-6 rounded-card border border-line bg-card p-5" aria-labelledby="by-topic">
        <h2 id="by-topic" className="text-lg font-bold">
          Evidence by topic
        </h2>
        <p className="text-sm text-muted">One dot for each use we rated. The stronger the colour, the stronger the human evidence.</p>
        <ul className="mt-2 grid grid-cols-1 gap-x-8 md:grid-cols-2">
          {TOPIC_SLUGS.filter((t) => TOPICS[t].measures === "benefit").map((t) => (
            <DotRow key={t} href={`/science/topics/${t}`} name={TOPIC_LABEL[t]} ratings={TOPICS[t].ratings} />
          ))}
        </ul>
        <p className="mt-3 text-sm text-muted">
          Safety is rated separately, in words:{" "}
          <Link href="/science/topics/safety" className="link">
            safety evidence
          </Link>
          .
        </p>
      </section>

      <div id="explore" className="mt-8 scroll-mt-6">
        <StudyExplorer studies={STUDIES} />
      </div>
    </div>
  );
}
