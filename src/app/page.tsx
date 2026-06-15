import { CategorySection } from "@/components/sections/category-section";
import { ClosingSection } from "@/components/sections/closing-section";
import { DefensibleRecordSection } from "@/components/sections/defensible-record-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ManagerSupportSection } from "@/components/sections/manager-support-section";
import { PilotSection } from "@/components/sections/pilot-section";
import { PrincipalVisibilitySection } from "@/components/sections/principal-visibility-section";
import { ProblemSection } from "@/components/sections/problem-section";
import { ProductProofSection } from "@/components/sections/product-proof-section";
import { ResearchSection } from "@/components/sections/research-section";
import { SourceBackedIntelligenceSection } from "@/components/sections/source-backed-intelligence-section";
import { TrustSection } from "@/components/sections/trust-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <CategorySection />
      <PrincipalVisibilitySection />
      <ProductProofSection />
      <DefensibleRecordSection />
      <SourceBackedIntelligenceSection />
      <ResearchSection />
      <ManagerSupportSection />
      <TrustSection />
      <PilotSection />
      <ClosingSection />
    </>
  );
}
