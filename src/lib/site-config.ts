export const siteConfig = {
  name: "StrataOS",
  tagline: "A live portfolio risk brief for strata firms",
  description:
    "StrataOS turns strata communications into a live portfolio risk brief — buildings needing attention, recommended next actions, manager-reviewed draft replies, and defensible issue records.",
  pilotCta: "Apply for guided pilot access",
  howItWorksCta: "See how it works",
  howItWorksHref: "/product#how-it-works",
  whitePaperCta: "View research findings",
  whitePaperSummaryCta: "Read the research summary",
  whitePaperPdfNote:
    "Full white paper PDF will be released during the guided pilot period.",
  pilotHref: "/guided-pilot",
  pilotApplyHref: "/guided-pilot#apply",
  pilotContactEmail: "pilot@strataos.com",
  whitePaperHref: "/white-paper",
  productHref: "/product",
  trustHref: "/trust",
  trustPrinciplesHref: "/trust",
  footerTrust:
    "StrataOS supports operational visibility and record-building. It does not provide legal advice, predict tribunal outcomes, automatically send replies, or score manager performance.",
} as const;

export const navLinks = [
  { label: "Product", href: "/product" },
  { label: "Research", href: "/white-paper" },
  { label: "Guided pilot", href: "/guided-pilot" },
  { label: "Trust", href: "/trust" },
] as const;
