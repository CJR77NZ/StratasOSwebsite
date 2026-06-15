export const siteConfig = {
  name: "StrataOS",
  tagline: "Communication Risk Intelligence for strata portfolios",
  description:
    "StrataOS helps strata principals identify communication risk across buildings, support managers under pressure, and build the operational record of what happened.",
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
