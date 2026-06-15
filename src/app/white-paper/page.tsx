import type { Metadata } from "next";
import { WhitePaperPageContent } from "@/components/pages/white-paper-page-content";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Research on how communication risk signals recur, cluster, and appear before formal escalation in strata operations.",
};

export default function WhitePaperPage() {
  return <WhitePaperPageContent />;
}
