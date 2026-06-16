import type { Metadata } from "next";
import { TrustPageContent } from "@/components/pages/trust-page-content";

export const metadata: Metadata = {
  title: "Trust",
  description:
    "Source-backed recommendations and human-controlled action — StrataOS trust boundaries for strata firms.",
};

export default function TrustPage() {
  return <TrustPageContent />;
}
