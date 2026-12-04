import type { ReactNode } from "react";
import Link from "next/link";
import { PaperLink } from "@/components/paper-link";
import type { PeptideId, Topic } from "@/lib/studies";

/** The most-searched peptides, shared by /peptides/most-popular-peptides (which checks them) and the home page. */

/** Date of the Semrush exports in peptide_keyword_workbook.xlsx (US database). */
export const SEARCHES_DATED = "2026-11-09";

export type PopularEntry = {
  id: PeptideId;
  /** Display name. */
  name: string;
  /** The keyword whose volume we use: the peptide's own name. */
  keyword: string;
  /** Semrush estimate of average monthly US Google searches for `keyword`. */
  searches: number;
  /** Closely related searches, shown for context and not added to `searches`. */
  related?: { keyword: string; searches: number }[];
  /** Benefit ratings on topic pages that are about this peptide (looked up at build time). */
  ratings: [Topic, string][];
  /** One or two sentences restating what the linked pages say. No new findings. */
  note: ReactNode;
  /** Where to read more. */
  more: { href: string; label: string };
};

/** Ordered by searches, highest first (checked below). Volumes from peptide_keyword_workbook.xlsx, Keywords sheet. */
export const POPULAR: PopularEntry[] = [
  {
    id: "tirzepatide",
    name: "Tirzepatide",
    keyword: "tirzepatide",
    searches: 823000,
    ratings: [
      ["weight", "Prescription semaglutide and tirzepatide for weight loss"],
      ["blood-pressure", "Prescription GLP-1 drugs (semaglutide, tirzepatide) and blood pressure"],
      ["weight", "Muscle (lean mass) during GLP-1 treatment"],
      ["mens-health", "GLP-1 drugs (semaglutide, liraglutide, tirzepatide) for testosterone in men with obesity-related low testosterone"],
    ],
    note: (
      <>
        A prescription drug (Mounjaro, Zepbound). Large manufacturer-funded trials found average weight loss of up to 20.9%
        over 72 weeks. How much of the weight lost is muscle is the open question.
      </>
    ),
    more: { href: "/peptides/for-weight-loss", label: "Peptides for weight loss" },
  },
  {
    id: "semaglutide",
    name: "Semaglutide",
    keyword: "semaglutide",
    searches: 301000,
    ratings: [
      ["weight", "Prescription semaglutide and tirzepatide for weight loss"],
      ["weight", "Semaglutide and cardiovascular events in adults with heart disease and obesity"],
      ["oral-peptides", "Oral semaglutide tablet (a peptide drug with an absorption enhancer) for weight loss"],
      ["blood-pressure", "Prescription GLP-1 drugs (semaglutide, tirzepatide) and blood pressure"],
      ["womens-health", "GLP-1 drugs (liraglutide, semaglutide) for weight in women with PCOS"],
      ["weight", "Muscle (lean mass) during GLP-1 treatment"],
      ["womens-health", "GLP-1 drugs for periods, hormones and fertility in PCOS"],
      ["mens-health", "GLP-1 drugs (semaglutide, liraglutide, tirzepatide) for testosterone in men with obesity-related low testosterone"],
    ],
    note: (
      <>
        A prescription drug (Ozempic, Wegovy, Rybelsus) with large trials for weight loss and, in people with heart disease
        and obesity, cardiovascular events. The tablet form is absorbed only because it contains an absorption enhancer.
      </>
    ),
    more: { href: "/peptides/for-weight-loss", label: "Peptides for weight loss" },
  },
  {
    id: "collagen",
    name: "Collagen peptides",
    keyword: "collagen peptides",
    searches: 135000,
    related: [{ keyword: "hydrolyzed collagen", searches: 14800 }],
    ratings: [
      ["skin", "Oral collagen peptides"],
      ["muscle", "Oral collagen peptides with resistance training: fat-free mass"],
      ["muscle", "Oral collagen peptides with resistance training: strength"],
      ["joints", "Oral collagen for osteoarthritis symptoms"],
      ["joints", "Oral collagen peptides for exercise-related knee and joint pain (no arthritis)"],
      ["womens-health", "Oral collagen peptides for bone density after menopause"],
      ["joints", "Oral collagen for tendon problems (tendinopathy)"],
      ["hair", "Oral collagen peptides for hair"],
      ["brain", "Collagen peptides before bed for sleep"],
      ["gut", "Oral collagen peptides for gut health, bloating or gut barrier"],
    ],
    note: (
      <>
        The one supplement in the top ten with consistent trial results: for skin hydration and elasticity, and for fat-free
        mass alongside resistance training. The effects are small, and several trials have a high risk of bias or ties to
        collagen makers.
      </>
    ),
    more: { href: "/peptides/collagen-peptides", label: "Collagen peptides: what the evidence shows" },
  },
  {
    id: "tesamorelin",
    name: "Tesamorelin",
    keyword: "tesamorelin",
    searches: 110000,
    ratings: [["muscle", "Tesamorelin (approved for abdominal fat in HIV)"]],
    note: (
      <>
        A prescription drug (Egrifta) approved for extra abdominal fat in people with HIV. Its randomised trials are in that
        group; we found no trial in healthy people training for muscle.
      </>
    ),
    more: { href: "/peptides/peptides-for-muscle-growth", label: "Peptides for muscle growth" },
  },
  {
    id: "sermorelin",
    name: "Sermorelin",
    keyword: "sermorelin",
    searches: 110000,
    ratings: [],
    note: (
      <>
        Not rated. Our searches found no controlled trial, but we did not search as widely as for the others. Reviews we
        summarised group it with the growth-hormone-axis peptides sold as research compounds, whose claimed benefits they call{" "}
        <PaperLink id="dominikowski-2026" via="pmc">
          uncertain
        </PaperLink>
        .
      </>
    ),
    more: { href: "/peptides/peptides-for-muscle-growth", label: "Peptides for muscle growth" },
  },
  {
    id: "ghk-cu",
    name: "GHK-Cu",
    keyword: "GHK-Cu",
    searches: 60500,
    ratings: [["skin", "Topical GHK-Cu (copper peptide)"]],
    note: (
      <>
        A copper peptide used in skin creams. Most of the work is in cells and animals; the one small randomised skin trial we
        read found no objective difference. Injected GHK-Cu has no trial we found.
      </>
    ),
    more: { href: "/peptides/ghk-cu", label: "GHK-Cu profile" },
  },
  {
    id: "bpc-157",
    name: "BPC-157",
    keyword: "BPC-157",
    searches: 49500,
    ratings: [
      ["joints", "BPC-157 for tendon, ligament and joint problems"],
      ["gut", "BPC-157 for gut conditions (ulcers, colitis, fistulas)"],
      ["muscle", "BPC-157 and other research peptides"],
      ["hair", "BPC-157"],
    ],
    note: (
      <>
        Mostly animal evidence. A 2026 systematic review found three small uncontrolled human studies with 30 people in all,
        and no randomised trial (
        <PaperLink id="poolton-2026" via="doi">
          Poolton 2026
        </PaperLink>
        ).
      </>
    ),
    more: { href: "/peptides/bpc-157", label: "BPC-157 profile" },
  },
  {
    id: "ipamorelin",
    name: "Ipamorelin",
    keyword: "ipamorelin",
    searches: 40500,
    related: [{ keyword: "CJC-1295 ipamorelin", searches: 12100 }],
    ratings: [["muscle", "Ipamorelin and CJC-1295"]],
    note: (
      <>
        It triggers a brief release of growth hormone in healthy volunteers, and its one placebo-controlled trial (after bowel
        surgery) found no significant benefit. No trial we found tests muscle.
      </>
    ),
    more: { href: "/peptides/ipamorelin", label: "Ipamorelin profile" },
  },
  {
    id: "kpv",
    name: "KPV",
    keyword: "KPV peptide",
    searches: 33100,
    ratings: [
      ["immune", "KPV (anti-inflammatory tripeptide) for gut and skin inflammation"],
      ["gut", "KPV for colitis"],
    ],
    note: <>An anti-inflammatory tripeptide studied in human cell lines and mice. Our searches found no human trial.</>,
    more: { href: "/peptides/kpv", label: "KPV profile" },
  },
  {
    id: "mots-c",
    name: "MOTS-c",
    keyword: "MOTS-c",
    searches: 27100,
    ratings: [
      ["longevity", "MOTS-c for ageing and physical decline"],
      ["weight", "MOTS-c for obesity and insulin resistance"],
    ],
    note: (
      <>
        In mice it improved physical performance at all ages. Exercise raises the body&rsquo;s own MOTS-c, but our searches
        found no trial that gave MOTS-c to people.
      </>
    ),
    more: { href: "/peptides/mots-c", label: "MOTS-c: what the studies show" },
  },
  {
    id: "semax",
    name: "Semax",
    keyword: "semax",
    searches: 22200,
    ratings: [
      ["brain", "Semax after stroke and for reduced blood flow to the brain"],
      ["eye", "Semax nasal drops for optic nerve disease"],
      ["gut", "Semax nasal drops for peptic ulcers"],
    ],
    note: (
      <>
        Small Russian studies, mostly after stroke and in eye disease; none with a clinical outcome is described as
        placebo-controlled. We found no trial of semax as a memory or focus aid in healthy people.
      </>
    ),
    more: { href: "/peptides/semax", label: "Semax: what the studies show" },
  },
  {
    id: "cjc-1295",
    name: "CJC-1295",
    keyword: "CJC-1295",
    searches: 18100,
    related: [{ keyword: "CJC-1295 ipamorelin", searches: 12100 }],
    ratings: [["muscle", "Ipamorelin and CJC-1295"]],
    note: (
      <>
        Two 2006 trials in healthy adults found it raised growth hormone and IGF-I for days to weeks. A higher hormone level is
        not evidence of more muscle, and no trial we found tests muscle.
      </>
    ),
    more: { href: "/peptides/cjc-1295", label: "CJC-1295 profile" },
  },
  {
    id: "selank",
    name: "Selank",
    keyword: "selank",
    searches: 18100,
    ratings: [["brain", "Selank for anxiety disorders"]],
    note: (
      <>
        Three small Russian-language anxiety trials compared it with, or added it to, a benzodiazepine. None used a placebo.
      </>
    ),
    more: { href: "/peptides/selank", label: "Selank profile" },
  },
  {
    id: "tb-500",
    name: "TB-500",
    keyword: "TB-500",
    searches: 14800,
    ratings: [["joints", "TB-500 for tendon and ligament injury"]],
    note: (
      <>
        A seven-amino-acid fragment of thymosin beta-4, not the full protein. One rat tendon study and lab work; no human trial
        found.
      </>
    ),
    more: { href: "/peptides/tb-500", label: "TB-500 profile" },
  },
  {
    id: "thymosin-alpha-1",
    name: "Thymosin alpha-1",
    keyword: "thymosin alpha 1",
    searches: 9900,
    ratings: [
      ["immune", "Injected thymosin alpha-1 added to usual care in COPD flare-ups"],
      ["immune", "Injected thymosin alpha-1 for sepsis"],
      ["immune", "Injected thymosin alpha-1 for severe acute pancreatitis"],
      ["immune", "Injected thymosin alpha-1 for hepatitis B"],
      ["immune", "Thymosin alpha-1 added to cancer treatment"],
      ["immune", "Injected thymosin alpha-1 for COVID-19"],
      ["immune", "Thymosin alpha-1 as an adjunct to influenza vaccine in older adults"],
    ],
    note: (
      <>
        Injected as hospital treatment in trials of sepsis, pancreatitis, COPD flare-ups, hepatitis B and other conditions. A
        placebo-controlled sepsis trial of 1,106 adults found no difference in deaths.
      </>
    ),
    more: { href: "/peptides/peptides-for-immune-system", label: "Peptides for the immune system" },
  },
  {
    id: "epitalon",
    name: "Epitalon",
    keyword: "epitalon",
    searches: 6600,
    ratings: [
      ["longevity", "Epithalamin, epitalon and Thymalin (Russian 'peptide bioregulators') for ageing and lifespan"],
      ["brain", "Epitalon for sleep"],
    ],
    note: (
      <>
        The reports of fewer deaths in older people come from two Russian studies by one research group, whose abstracts give
        no group sizes or statistics. Our searches found no sleep trial.
      </>
    ),
    more: { href: "/peptides/peptides-for-anti-aging", label: "Peptides for anti-aging" },
  },
  {
    id: "marine-collagen",
    name: "Marine collagen peptides",
    keyword: "marine collagen peptides",
    searches: 5400,
    ratings: [
      ["skin", "Oral marine (fish-derived) collagen peptides"],
      ["blood-pressure", "Marine collagen peptides added to usual care in type 2 diabetes with hypertension"],
      ["joints", "Oral marine (fish-derived) collagen peptides for joints and tendons"],
      ["immune", "Oral marine (fish-derived) peptides for immune function"],
      ["eye", "Oral marine (fish-derived) peptides for eyesight"],
    ],
    note: (
      <>
        Collagen made from fish. Two skin trials report benefits but are weakly reported, and we found no human trial for joints
        and tendons. The fish-allergy risk is on the{" "}
        <Link href="/peptides/collagen-peptides-side-effects" className="link">
          side-effects page
        </Link>
        .
      </>
    ),
    more: { href: "/peptides/marine-vs-bovine-collagen", label: "Marine vs bovine collagen" },
  },
  {
    id: "dsip",
    name: "DSIP (delta sleep-inducing peptide)",
    keyword: "delta sleep inducing peptide",
    searches: 4400,
    ratings: [["brain", "DSIP (delta sleep-inducing peptide) for insomnia"]],
    note: (
      <>
        A few small injected trials from 1987 to 1992 disagree: one reported a large improvement, two found weak or clinically
        insignificant effects. We found no modern trial.
      </>
    ),
    more: { href: "/peptides/peptides-for-sleep", label: "Peptides for sleep" },
  },
  {
    id: "thymosin-beta-4",
    name: "Thymosin beta-4",
    keyword: "thymosin beta 4",
    searches: 2900,
    ratings: [
      ["eye", "Thymosin beta-4 eye drops (RGN-259) for dry eye and corneal healing"],
      ["skin", "Topical thymosin beta-4 for venous leg ulcers"],
      ["hair", "Thymosin beta-4 (TB-500 is a related, distinct fragment)"],
    ],
    note: (
      <>
        The full 43-amino-acid protein, tested in small company-linked trials as eye drops and on leg ulcers. Those results do
        not apply to TB-500.
      </>
    ),
    more: { href: "/peptides/tb-500", label: "TB-500 profile (explains the difference)" },
  },
];
