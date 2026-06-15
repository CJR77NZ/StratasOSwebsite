export type PortfolioBuildingId = "harbour-view" | "the-masonry" | "lakefront";

export type PortfolioBuildingTone = "pressure" | "support" | "watch";

export type PortfolioBuilding = {
  id: PortfolioBuildingId;
  building: string;
  attention: string;
  whyItMatters: string;
  supportPath: string;
  recordStatus: string;
  tone: PortfolioBuildingTone;
  /** Index in the desktop portfolio pressure grid (0–19) */
  mapGridIndex: number;
};

export const PORTFOLIO_BUILDINGS: PortfolioBuilding[] = [
  {
    id: "harbour-view",
    building: "Harbour View Towers",
    attention: "Elevated building attention",
    whyItMatters: "Repeat complaints with unresolved communication pressure",
    supportPath: "Review repeat complaints and coordinate next owner update",
    recordStatus: "Issue timeline building",
    tone: "pressure",
    mapGridIndex: 10,
  },
  {
    id: "the-masonry",
    building: "The Masonry",
    attention: "Support path open",
    whyItMatters: "Contractor friction with delayed stakeholder update",
    supportPath: "Confirm next communication and owner update",
    recordStatus: "Actions partially logged",
    tone: "support",
    mapGridIndex: 13,
  },
  {
    id: "lakefront",
    building: "Lakefront Residences",
    attention: "Building attention noted",
    whyItMatters: "Formal language shift in owner correspondence",
    supportPath: "Review linked communications and timeline",
    recordStatus: "Source excerpts linked",
    tone: "watch",
    mapGridIndex: 5,
  },
];

export const PORTFOLIO_BUILDING_BY_ID = Object.fromEntries(
  PORTFOLIO_BUILDINGS.map((b) => [b.id, b]),
) as Record<PortfolioBuildingId, PortfolioBuilding>;

export const DEFAULT_PORTFOLIO_BUILDING_ID: PortfolioBuildingId = "harbour-view";

export const toneAccent: Record<PortfolioBuildingTone, string> = {
  pressure: "var(--signal-terracotta)",
  support: "var(--signal-amber)",
  watch: "var(--signal-sand)",
};
