import type { Metadata } from "next";
import { TrustPageContent } from "@/components/pages/trust-page-content";

export const metadata: Metadata = {
  title: "Trust",
  description:
    "StrataOS trust boundaries — operational accountability, source-backed intelligence, and human control over every action.",
};

export default function TrustPage() {
  return <TrustPageContent />;
}
