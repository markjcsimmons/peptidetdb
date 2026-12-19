import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { STUDIES } from "@/lib/studies";
import { TOPICS, TOPIC_SLUGS } from "@/lib/topics";
import { LEGAL_REVIEWED } from "@/lib/legal-status";
import { GRADES_CHECKED_ON } from "@/lib/grades";
import { LATEST_UPDATE } from "@/lib/updates";

export default function sitemap(): MetadataRoute.Sitemap {
  const stat = (path: string, lastModified: string): MetadataRoute.Sitemap[number] => ({
    url: `${SITE.url}${path}`,
    lastModified,
  });
  return [
    stat("/", SITE.lastReviewed),
    stat("/peptides", SITE.lastReviewed),
    stat("/peptides/by-goal", "2026-11-12"),
    stat("/peptides/a-z", "2026-11-12"),
    stat("/peptides/how-peptides-work", "2026-12-04"),
    stat("/peptides/what-do-peptides-do", "2026-11-10"),
    stat("/peptides/are-peptides-steroids", "2026-11-10"),
    stat("/peptides/collagen-peptides-benefits", "2026-11-10"),
    stat("/peptides/collagen-peptides-side-effects", "2026-11-10"),
    stat("/peptides/marine-vs-bovine-collagen", "2026-11-10"),
    stat("/peptides/how-to-read-a-peptide-coa", "2026-11-10"),
    stat("/peptides/collagen-peptides", "2026-11-10"),
    stat("/peptides/best-collagen-peptides", GRADES_CHECKED_ON),
    stat("/products", "2026-11-15"),
    stat("/whats-new", LATEST_UPDATE),
    stat("/peptides/best-peptides-for-skin", "2026-12-18"),
    stat("/peptides/peptides-for-hair-growth", TOPICS.hair.reviewedOn),
    stat("/peptides/peptides-for-joint-pain", TOPICS.joints.reviewedOn),
    stat("/peptides/peptides-for-sleep", TOPICS.brain.reviewedOn),
    stat("/peptides/nootropic-peptides", TOPICS.brain.reviewedOn),
    stat("/peptides/peptides-for-women", TOPICS["womens-health"].reviewedOn),
    stat("/peptides/peptides-for-gut-health", TOPICS.gut.reviewedOn),
    stat("/peptides/peptides-for-blood-pressure", TOPICS["blood-pressure"].reviewedOn),
    stat("/peptides/peptides-for-eye-health", TOPICS.eye.reviewedOn),
    stat("/peptides/peptides-for-anti-aging", TOPICS.longevity.reviewedOn),
    stat("/peptides/peptides-for-immune-system", TOPICS.immune.reviewedOn),
    stat("/peptides/peptides-for-men", TOPICS["mens-health"].reviewedOn),
    stat("/peptides/peptides-for-athletes", "2026-11-13"),
    stat("/peptides/most-popular-peptides", "2026-11-14"),
    stat("/peptides/oral-peptides", TOPICS["oral-peptides"].reviewedOn),
    stat("/peptides/peptides-for-muscle-growth", "2026-11-10"),
    stat("/peptides/bpc-157", "2026-11-10"),
    stat("/peptides/kpv", "2026-11-10"),
    stat("/peptides/mots-c", "2026-11-18"),
    stat("/peptides/semax", "2026-11-18"),
    stat("/peptides/ghk-cu", "2026-11-12"),
    stat("/peptides/tb-500", "2026-11-12"),
    stat("/peptides/selank", "2026-11-10"),
    stat("/peptides/ipamorelin", "2026-11-10"),
    stat("/peptides/cjc-1295", "2026-11-10"),
    stat("/peptides/for-weight-loss", "2026-11-10"),
    stat("/grading-rubric", "2026-11-13"),
    stat("/peptides/legal-status", LEGAL_REVIEWED),
    stat("/peptides/oral-marine-peptides", SITE.lastReviewed),
    stat("/science", SITE.lastReviewed),
    stat("/science/methodology", SITE.lastReviewed),
    stat("/about", "2026-12-18"),
    stat("/privacy", "2026-12-18"),
    stat("/editorial-policy", SITE.lastReviewed),
    stat("/corrections", SITE.lastReviewed),
    stat("/data", SITE.lastReviewed),
    stat("/glossary", SITE.lastReviewed),
    ...TOPIC_SLUGS.map((t) => stat(`/science/topics/${t}`, TOPICS[t].reviewedOn)),
    ...STUDIES.filter((s) => !s.googleNoindex).map((s) => stat(`/science/${s.id}`, s.verifiedOn)),
  ];
}
