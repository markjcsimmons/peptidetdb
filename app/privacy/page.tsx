import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { formatDate } from "@/lib/format";

/**
 * Describes what the code does: app/layout.tsx (Google Analytics, Vercel Web Analytics, saved theme),
 * components/site-search.tsx and components/product-finder.tsx (what reaches the page address).
 * Update this page and its date when any of those change, or when a form, embed or new script is added.
 */
const UPDATED = "2026-12-18";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "What PeptideTDB collects when you visit, which cookies it sets, who receives the data, and how to opt out or ask for deletion.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  const email = (
    <a href={`mailto:${SITE.contactEmail}`} className="link">
      {SITE.contactEmail}
    </a>
  );
  return (
    <div className="mx-auto max-w-3xl md:mx-0 space-y-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Privacy</h1>
        <p className="mt-3 max-w-prose text-lg text-muted">
          What {SITE.name} collects when you visit, who receives it, and what you can do about it.
        </p>
      </header>

      <section>
        <h2 className="text-xl font-semibold">Who runs this site</h2>
        <p className="mt-3 max-w-prose">{SITE.disclosure}</p>
        <p className="mt-3 max-w-prose">
          Read more about{" "}
          <Link href="/about" className="link">
            who runs this site
          </Link>
          , or email {email}.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">What is collected</h2>
        <p className="mt-3 max-w-prose">
          The site uses Google Analytics 4 (measurement ID G-TJ0CVG6M86) to see how people find and use it. It records:
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>the pages you view, and the site that sent you here</li>
          <li>your approximate location, device type and browser</li>
          <li>how far you scroll, links you follow to other sites, and files you download</li>
          <li>use of forms and videos, and site search terms in the case described below</li>
        </ul>
        <p className="mt-3 max-w-prose">
          Vercel, which hosts the site, also counts page views for us without cookies. Like any web host, it receives
          the technical details of each request, such as your IP address and browser.
        </p>
        <p className="mt-3 max-w-prose">
          There are no accounts or sign-up forms. If you email us, we receive your address and what you write.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">Searches and health topics</h2>
        <p className="mt-3 max-w-prose">
          The pages you read can suggest which peptides or health goals interest you. Google Analytics receives the
          address and title of each page you open. Filters you pick in the product finder, such as a health benefit,
          become part of the address, so they are included too.
        </p>
        <p className="mt-3 max-w-prose">
          Words you type in the search box are normally matched in your browser and not sent to Google. There is one
          exception: if you submit the home page search before the page has finished loading, your search can become
          part of the address, and Google Analytics then records it.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">Cookies and saved settings</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>
            <strong>_ga</strong> and <strong>_ga_TJ0CVG6M86</strong> are set by Google Analytics when a page loads. They
            tell one browser from another and last up to 2 years by default.
          </li>
          <li>
            <strong>theme</strong> is saved in your browser&rsquo;s local storage if you use the light or dark switch. It
            remembers your choice and stays until you clear it.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold">Why it is used, and who receives it</h2>
        <p className="mt-3 max-w-prose">
          We use this data to understand the site&rsquo;s traffic and improve the site. Google processes the Google
          Analytics data for us, and Vercel processes the page counts. The optional Google Analytics account data-sharing
          settings are turned off. Google explains{" "}
          <a href="https://policies.google.com/technologies/partner-sites" className="link">
            how it uses data from sites that use its services
          </a>
          .
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">Your choices</h2>
        <p className="mt-3 max-w-prose">
          You can block or delete cookies in your browser&rsquo;s settings, or install{" "}
          <a href="https://tools.google.com/dlpage/gaoptout" className="link">
            Google&rsquo;s opt-out add-on
          </a>
          . The site works without the cookies.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">Questions and deletion</h2>
        <p className="mt-3 max-w-prose">
          To ask a privacy question or request deletion of your data, email {email}. Analytics records are tied to a
          cookie, not a name, so include the value of your _ga cookie if you can. Without it, we may not be able to tell
          which records are yours.
        </p>
      </section>

      <p className="text-sm text-muted">Last updated {formatDate(UPDATED)}.</p>
    </div>
  );
}
