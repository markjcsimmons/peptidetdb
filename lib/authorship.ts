import { absoluteUrl } from "./format";
import { SITE } from "./site";

/**
 * Who a page is by. Bylines (components/byline.tsx) and structured data name the site, not a person: the operator
 * asked for their name to appear once, on /about. Structured data must match what the page shows, so keep the two in
 * step. No clinician or scientist has reviewed the pages: never write "medically reviewed" or "expert reviewed", and
 * add `reviewedBy` only for someone listed in PAGE_REVIEWERS.
 */
export const HOW_WE_WORK = "/about#how-pages-are-made";

export const AUTHOR_LD = { "@type": "Organization", "@id": `${absoluteUrl("/about")}#organization`, name: SITE.name, url: absoluteUrl("/about") };

export type Reviewer = {
  name: string;
  /** Qualifications we have checked, e.g. "PhD, biochemistry". */
  credentials: string;
  /** A public page that confirms who they are. */
  url: string;
  /** Date they reviewed this page, YYYY-MM-DD. */
  reviewedOn: string;
};

/**
 * Outside reviewers, by page path. The byline shows a reviewer only on the pages listed here, and nothing at all
 * until there is one. Add an entry only when a named, qualified person outside the site has read that page.
 */
export const PAGE_REVIEWERS: Record<string, Reviewer> = {};
