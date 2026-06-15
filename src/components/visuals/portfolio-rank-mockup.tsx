"use client";

import { useState } from "react";
import { PortfolioBuildingAttention } from "./portfolio-building-attention";
import { DEFAULT_PORTFOLIO_BUILDING_ID, type PortfolioBuildingId } from "@/lib/portfolio-buildings";

/** @deprecated Use PortfolioVisibilityPanel */
export function PortfolioRankMockup() {
  const [selectedId, setSelectedId] = useState<PortfolioBuildingId>(DEFAULT_PORTFOLIO_BUILDING_ID);
  return <PortfolioBuildingAttention selectedId={selectedId} onSelect={setSelectedId} />;
}
