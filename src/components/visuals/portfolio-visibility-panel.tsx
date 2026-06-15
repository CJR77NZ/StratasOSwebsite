"use client";

import { useState } from "react";
import { PortfolioBuildingAttention } from "@/components/visuals/portfolio-building-attention";
import { PortfolioPressureMap } from "@/components/visuals/portfolio-pressure-map";
import {
  DEFAULT_PORTFOLIO_BUILDING_ID,
  type PortfolioBuildingId,
} from "@/lib/portfolio-buildings";

export function PortfolioVisibilityPanel() {
  const [selectedBuildingId, setSelectedBuildingId] = useState<PortfolioBuildingId>(
    DEFAULT_PORTFOLIO_BUILDING_ID,
  );

  return (
    <div className="space-y-5 lg:space-y-6">
      <PortfolioPressureMap
        selectedBuildingId={selectedBuildingId}
        onSelectBuilding={setSelectedBuildingId}
      />
      <PortfolioBuildingAttention
        selectedId={selectedBuildingId}
        onSelect={setSelectedBuildingId}
      />
    </div>
  );
}
