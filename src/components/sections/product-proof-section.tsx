import { SectionShell } from "@/components/ui/section-shell";
import { ProductOperatingModel } from "@/components/visuals/product-operating-model";

export function ProductProofSection() {
  return (
    <SectionShell
      id="product"
      tone="elevated"
      className="!pb-12 md:!pb-14"
      eyebrow="How it works"
      title="From communications to a live portfolio risk brief."
      subtitle="StrataOS connects communication evidence to building attention, recommended next actions, draft replies, and the issue record."
      headerClassName="max-w-2xl"
    >
      <ProductOperatingModel />
    </SectionShell>
  );
}
