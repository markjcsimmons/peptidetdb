import type { PeptideId, Topic } from "./studies";
import type { Route } from "@/components/ranked-list";

/**
 * Quick facts shown at the top of each peptide profile. Every line restates what the profile page itself says
 * (its short answer and legal section); ratings are looked up in lib/topics.ts by subject so they stay current.
 * When a profile's text changes, change its facts here too.
 */
export type ProfileFacts = {
  peptide: PeptideId;
  /** One line: what it is and what it is promoted for. */
  what: string;
  /** Forms the page discusses. Omit when the page does not make them plain. */
  routes?: Route[];
  /** US regulatory status in one or two sentences, as the page states it on its review date. */
  status: string;
  /** Benefit ratings for this peptide on the topic pages. */
  ratings: [Topic, string][];
  /** Safety rating on the safety topic page, where one names this peptide. */
  safety?: string;
  /**
   * How much human evidence there is, for the panel under the short answer. `{n}` in the heading becomes the number of
   * people in `study` (lib/study-meta.ts): the largest human study, or a review that pools them all. `null` means our
   * searches found no human trial; leave `study` out when the abstracts give no number.
   */
  human: { heading: string; note: string; study?: string | null };
};

export const PROFILE_FACTS: Record<string, ProfileFacts> = {
  "/peptides/bpc-157": {
    peptide: "bpc-157",
    human: {
      heading: "The human studies add up to {n} people",
      note: "Three small studies (knee injections, a bladder treatment and an infusion), none with a control group. A 2026 systematic review rated the certainty of the evidence very low.",
      study: "poolton-2026",
    },
    what: "A synthetic 15-amino-acid peptide promoted for injury recovery.",
    routes: ["injected", "oral"],
    status:
      "Not FDA-approved for any use. FDA's advisory committee recommended it for the 503A bulks list in July 2026 (not binding); no final FDA decision.",
    ratings: [
      ["joints", "BPC-157 for tendon, ligament and joint problems"],
      ["gut", "BPC-157 for gut conditions (ulcers, colitis, fistulas)"],
      ["muscle", "BPC-157 and other research peptides"],
      ["hair", "BPC-157"],
    ],
    safety: "BPC-157 (unapproved)",
  },
  "/peptides/kpv": {
    peptide: "kpv",
    human: {
      heading: "We found no human trial of KPV",
      note: "The evidence we found is laboratory and mouse studies, and a review proposing it for wounds.",
      study: null,
    },
    what: "A three-amino-acid peptide promoted for inflammation, gut problems and skin healing.",
    status: "Not an FDA-approved drug. FDA's advisory committee reviewed it in July 2026; no final FDA decision.",
    ratings: [
      ["immune", "KPV (anti-inflammatory tripeptide) for gut and skin inflammation"],
      ["gut", "KPV for colitis"],
    ],
  },
  "/peptides/ghk-cu": {
    peptide: "ghk-cu",
    human: {
      heading: "The largest human trial had {n} people",
      note: "It tested a copper-peptide cream on leg ulcers, which did no better than placebo, and its abstract does not call the peptide GHK-Cu. We found no trial of injected GHK-Cu.",
      study: "bishop-1992",
    },
    what: "A copper-bound three-amino-acid peptide promoted for skin, hair and healing.",
    routes: ["topical", "injected"],
    status:
      "Sold as a cosmetic ingredient. FDA lists GHK-Cu for injectable routes among compounding nominations that were withdrawn (FDA page current as of 22 April 2026).",
    ratings: [["skin", "Topical GHK-Cu (copper peptide)"]],
  },
  "/peptides/tb-500": {
    peptide: "tb-500",
    human: {
      heading: "We found no human trial of TB-500",
      note: "Trials in people used the full protein, thymosin beta-4, and do not show what TB-500 does.",
      study: null,
    },
    what: "A seven-amino-acid fragment of the protein thymosin beta-4 (Ac-LKKTETQ), sold for injury recovery.",
    routes: ["injected"],
    status:
      "Not FDA-approved. FDA's compounding page lists it among withdrawn nominations; FDA's advisory committee recommended it for the 503A bulks list for wound healing in July 2026 (not binding); no final FDA decision.",
    ratings: [["joints", "TB-500 for tendon and ligament injury"]],
    safety: "Other unapproved research peptides (CJC-1295, ipamorelin, MK-677, TB-500 and others)",
  },
  "/peptides/mots-c": {
    peptide: "mots-c",
    human: {
      heading: "We found no trial that gave MOTS-c to people",
      note: "Human studies only measure the MOTS-c the body makes itself, and they disagree.",
      study: null,
    },
    what: "A 16-amino-acid peptide made in mitochondria, promoted for weight loss, metabolism and ageing.",
    status:
      "Not an FDA-approved drug. FDA's compounding page lists its nomination as withdrawn; FDA's advisory committee reviewed it for obesity and osteoporosis in July 2026; no final FDA decision.",
    ratings: [
      ["weight", "MOTS-c for obesity and insulin resistance"],
      ["longevity", "MOTS-c for ageing and physical decline"],
      ["womens-health", "MOTS-c for bone loss after menopause (osteoporosis)"],
    ],
  },
  "/peptides/semax": {
    peptide: "semax",
    human: {
      heading: "The largest human study had {n} people",
      note: "It was a Russian study of reduced blood supply to the brain, and its abstract describes no comparison group. We found no trial of semax as a memory or focus aid in healthy people.",
      study: "gusev-2005",
    },
    what: "A Russian seven-amino-acid peptide from a fragment of the hormone ACTH, promoted for memory and focus.",
    routes: ["nasal"],
    status:
      "Not an FDA-approved drug. FDA's compounding page lists it among withdrawn nominations; FDA's advisory committee recommended it for the 503A bulks list in July 2026 (not binding); no final FDA decision.",
    ratings: [
      ["brain", "Semax after stroke and for reduced blood flow to the brain"],
      ["eye", "Semax nasal drops for optic nerve disease"],
      ["gut", "Semax nasal drops for peptic ulcers"],
    ],
  },
  "/peptides/selank": {
    peptide: "selank",
    human: {
      heading: "The largest human study had {n} people",
      note: "It added selank to a benzodiazepine. None of the three trials we found had a placebo group, so they cannot show that selank works better than no treatment.",
      study: "medvedev-2015",
    },
    what: "A peptide promoted for anxiety.",
    status:
      "Not an approved drug in the sources we reviewed. FDA's compounding page lists its nomination as withdrawn.",
    ratings: [["brain", "Selank for anxiety disorders"]],
  },
  "/peptides/ipamorelin": {
    peptide: "ipamorelin",
    human: {
      heading: "The largest human trial had {n} people",
      note: "It tested recovery after bowel surgery and found no significant benefit. We found no controlled human trial for muscle, fat loss or recovery from exercise.",
      study: "beck-2014",
    },
    what: "An injectable peptide that stimulates the release of growth hormone.",
    routes: ["injected"],
    status:
      "Not an approved drug. FDA lists ipamorelin acetate in Category 2 for 503B outsourcing facilities (added 29 September 2023).",
    ratings: [["muscle", "Ipamorelin and CJC-1295"]],
    safety: "Other unapproved research peptides (CJC-1295, ipamorelin, MK-677, TB-500 and others)",
  },
  "/peptides/cjc-1295": {
    peptide: "cjc-1295",
    human: {
      heading: "The human studies measured hormones, not muscle",
      note: "Two small 2006 studies in healthy adults showed higher growth hormone and IGF-I. We found no controlled human trial for muscle, strength or body composition.",
    },
    what: "A long-acting analogue of growth-hormone-releasing hormone.",
    routes: ["injected"],
    status: "Not an approved drug. It was not one of the seven peptides FDA's advisory committee reviewed in July 2026.",
    ratings: [["muscle", "Ipamorelin and CJC-1295"]],
    safety: "Other unapproved research peptides (CJC-1295, ipamorelin, MK-677, TB-500 and others)",
  },
};
