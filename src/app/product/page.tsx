import type { Metadata } from "next";
import { ProductPageContent } from "@/components/pages/product-page-content";

export const metadata: Metadata = {
  title: "Product",
  description:
    "A live portfolio risk brief for strata — building attention, recommended next actions, manager-reviewed draft replies, and defensible issue records.",
};

export default function ProductPage() {
  return <ProductPageContent />;
}
