import type { Metadata } from "next";
import { GuidedPilotPageContent } from "@/components/pages/guided-pilot-page-content";

export const metadata: Metadata = {
  title: "Guided pilot",
  description:
    "Join the guided StrataOS pilot — test Communication Risk Intelligence with guided setup, first-brief review, and founder-led support.",
};

export default function GuidedPilotPage() {
  return <GuidedPilotPageContent />;
}
