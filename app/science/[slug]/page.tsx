import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { STUDIES, STUDY_BY_ID, relatedStudies, shortCite, DELIVERY_LABEL, KIND_HINT, KIND_LABEL, PEPTIDE_LABEL, TOPIC_LABEL, type Study } from "@/lib/studies";
import { absoluteUrl, formatDate, trimText } from "@/lib/format";
import { SITE } from "@/lib/site";
import { AUTHOR_LD } from "@/lib/authorship";
import { PaperLink } from "@/components/paper-link";
import { Byline } from "@/components/byline";
import { JsonLd } from "@/components/json-ld";
import { CARD } from "@/components/ui";
import { EvidenceRung } from "@/components/evidence-rung";

export const dynamicParams = false;

export function generateStaticParams() {
  return STUDIES.map((s) => ({ slug: s.id }));
}

function firstAuthorSurname(s: Study) {
  return s.authors.split(",")[0].trim().replace(/\s+[A-Z]{1,3}$/, "");
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = STUDY_BY_ID.get(slug);
  if (!s) return {};
  const subject = s.peptides.length > 2 ? "Peptides" : PEPTIDE_LABEL[s.peptides[0]];
  const noun: Record<Study["kind"], string> = {
    "meta-analysis": "meta-analysis",
    "systematic-review": "systematic review",
    "human-controlled": "trial",
    "human-uncontrolled": "human study",
    review: "review",
    animal: "animal study",
    "in-vitro": "lab study",
    "lab-analysis": "lab analysis",
  };
  return {
    title: `${firstAuthorSurname(s)} ${s.year}: ${subject} ${noun[s.kind]}`,
    description: trimText(s.finding, 155),
    alternates: { canonical: `/science/${s.id}` },
    ...(s.googleNoindex ? { robots: { googleBot: { index: false, follow: true } } } : {}),
  };
}

const ROW = "border-b border-line py-3 first:pt-0 last:border-b-0 last:pb-0";

function Fact({ label, children }: { label: string; children?: React.ReactNode }) {
  if (!children) return null;
  return (
    <div className={ROW}>
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="mt-0.5 leading-snug">{children}</dd>
    </div>
  );
}

export default async function StudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = STUDY_BY_ID.get(slug);
  if (!s) notFound();
  const related = relatedStudies(s);

  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    // "Summary of": the author below wrote this page, not the paper, which is under `citation` with its own authors.
    headline: trimText(`Summary of: ${s.title.replace(/\.$/, "")}`, 110),
    description: trimText(s.finding, 200),
    url: absoluteUrl(`/science/${s.id}`),
    dateModified: s.verifiedOn,
    author: AUTHOR_LD,
    publisher: { "@type": "Organization", name: SITE.name, url: absoluteUrl("/") },
    about: s.peptides.map((p) => ({ "@type": "Thing", name: PEPTIDE_LABEL[p] })),
    citation: {
      "@type": "ScholarlyArticle",
      name: s.title.replace(/\.$/, ""),
      author: s.authors.split(",").map((a) => ({ "@type": "Person", name: a.trim() })),
      datePublished: String(s.year),
      isPartOf: { "@type": "Periodical", name: s.journal },
      sameAs: `https://pubmed.ncbi.nlm.nih.gov/${s.pmid}/`,
      ...(s.doi ? { identifier: { "@type": "PropertyValue", propertyID: "doi", value: s.doi } } : {}),
    },
  };

  return (
    <article>
      <JsonLd data={ld} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Studies", item: absoluteUrl("/science") },
            { "@type": "ListItem", position: 2, name: shortCite(s), item: absoluteUrl(`/science/${s.id}`) },
          ],
        }}
      />
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/science" className="link">
          Studies
        </Link>{" "}
        / {shortCite(s)}
      </nav>

      <p className="mt-5 eyebrow text-accent">{KIND_LABEL[s.kind]}</p>
      <h1 className="mt-1 max-w-[52rem] text-2xl font-bold sm:text-3xl">{s.title.replace(/\.$/, "")}</h1>
      <p className="mt-2 max-w-[52rem] text-sm text-muted">
        {s.authors.split(",").length > 6 ? `${s.authors.split(",").slice(0, 6).join(",")}, et al` : s.authors}.{" "}
        <em>{s.journal}</em>. {s.year}
        {s.ref ? `; ${s.ref}` : ""}.
      </p>
      <p className="mt-1 text-sm">
        <PaperLink id={s.id} />
        {s.pmcid && (
          <>
            {" · "}
            <PaperLink id={s.id} via="pmc" />
          </>
        )}
        {s.doi && (
          <>
            {" · "}
            <PaperLink id={s.id} via="doi" />
          </>
        )}
      </p>

      <Byline path={`/science/${s.id}`} summary />

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,1fr)_18rem] lg:grid-cols-[minmax(0,1fr)_21rem]">
        <div className="space-y-4">
          <section className={CARD}>
            <h2 className="text-lg font-bold">What it found</h2>
            <p className="mt-1.5 max-w-prose text-lg [text-wrap:pretty]">{s.finding}</p>
          </section>
          <section className={CARD}>
            <h2 className="text-lg font-bold">What it doesn&rsquo;t show</h2>
            <p className="mt-1.5 max-w-prose text-soft [text-wrap:pretty]">{s.caveat}</p>
          </section>
          {s.unverified && (
            <section className={CARD}>
              <h2 className="text-lg font-bold">Claims we could not verify</h2>
              <p className="mt-1.5 max-w-prose text-soft [text-wrap:pretty]">{s.unverified}</p>
            </section>
          )}
          <section className={CARD}>
            <h2 className="text-lg font-bold">Funding and conflicts of interest</h2>
            <p className="mt-1.5 max-w-prose text-soft [text-wrap:pretty]">
              {s.funding ?? "No funding or conflict-of-interest statement appears in the PubMed record. Check the full text."}
            </p>
          </section>
        </div>
        <section aria-label="Study details" className={`${CARD} self-start`}>
          <dl>
            <Fact label="Who or what was studied">{s.population}</Fact>
            <Fact label="Design">{s.design}</Fact>
            <Fact label="Dose">{s.dose}</Fact>
            <Fact label="Duration">{s.duration}</Fact>
            <Fact label="How it was given">{s.delivery.map((d) => DELIVERY_LABEL[d]).join(", ")}</Fact>
            <Fact label={s.peptides.length > 1 ? "Peptides" : "Peptide"}>
              {s.peptides.map((p, i) => (
                <span key={p}>
                  {i > 0 && ", "}
                  <Link href={`/science?peptide=${p}#explore`} className="link">
                    {PEPTIDE_LABEL[p]}
                  </Link>
                </span>
              ))}
            </Fact>
            <Fact label="Evidence pages">
              {s.topics.map((t, i) => (
                <span key={t}>
                  {i > 0 && ", "}
                  <Link href={`/science/topics/${t}`} className="link">
                    {TOPIC_LABEL[t]}
                  </Link>
                </span>
              ))}
            </Fact>
          </dl>
          <div className="mt-3 border-t border-line pt-3">
            <EvidenceRung kind={s.kind} />
            <p className="mt-2 text-sm text-muted">{KIND_HINT[s.kind]}</p>
          </div>
        </section>
      </div>

      <p className="mt-6 max-w-prose text-sm text-muted">
        Summary written from the study&apos;s abstract and checked against PubMed on {formatDate(s.verifiedOn)}.{" "}
        <Link href="/science/methodology" className="link">
          How we check studies
        </Link>
        . Educational information, not medical advice.
      </p>

      {related.length > 0 && (
        <section className="mt-10">
          <h2 className="text-2xl font-bold">Related studies</h2>
          <ul className="mt-3 space-y-2">
            {related.map((r) => (
              <li key={r.id}>
                <Link href={`/science/${r.id}`} className="link">
                  {r.title.replace(/\.$/, "")}
                </Link>{" "}
                <span className="text-sm text-muted">({shortCite(r)})</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
