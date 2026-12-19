import Link from "next/link";
import { AUTHOR_LD, HOW_WE_WORK, PAGE_REVIEWERS } from "@/lib/authorship";
import { absoluteUrl, formatDate } from "@/lib/format";
import { GUIDES } from "@/lib/guides";
import { SITE } from "@/lib/site";
import { PAGE_PUBLISHED } from "@/lib/updates";
import { JsonLd } from "@/components/json-ld";

/**
 * Who the page is by, under its title. Required on every guide, topic and study page (scripts/build-markdown.ts
 * fails the build without it). Guides and topic pages also get Article data naming the same author; study pages have
 * their own. `summary` is for study pages, where a plain "By" under the paper's title would read as the paper's author.
 */
export function Byline({ path, headline, modified, summary = false, className = "mt-2" }: { path: string; headline?: string; modified?: string; summary?: boolean; className?: string }) {
  const title = headline ?? GUIDES.find((g) => g.path === path)?.title;
  const reviewer = PAGE_REVIEWERS[path];
  return (
    <>
      {title && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Article",
            headline: title,
            url: absoluteUrl(path),
            ...(PAGE_PUBLISHED[path] ? { datePublished: PAGE_PUBLISHED[path] } : {}),
            ...(modified ? { dateModified: modified } : {}),
            author: AUTHOR_LD,
            publisher: { "@type": "Organization", name: SITE.name, url: absoluteUrl("/") },
          }}
        />
      )}
      <p className={`${className} text-sm text-muted`}>
        {summary ? "Summary by" : "By"} {SITE.name}. Prepared with AI assistance.{" "}
        <Link href={HOW_WE_WORK} rel="author" className="link">
          How we make these pages
        </Link>
        .
        {reviewer && (
          <>
            {" "}
            Reviewed by{" "}
            <a href={reviewer.url} className="link">
              {reviewer.name}
            </a>
            , {reviewer.credentials}, on {formatDate(reviewer.reviewedOn)}.
          </>
        )}
      </p>
    </>
  );
}
