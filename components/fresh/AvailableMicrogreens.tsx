import SectionHeading from "@/components/ui/SectionHeading";
import ProductCard from "@/components/fresh/ProductCard";
import type { MicrogreenProduct } from "@/types/microgreens";

interface AvailableMicrogreensProps {
  products: MicrogreenProduct[];
}

export default function AvailableMicrogreens({ products }: AvailableMicrogreensProps) {
  return (
    <section
      id="microgreens"
      aria-labelledby="microgreens-heading"
      className="scroll-mt-24 bg-canvas py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <SectionHeading
          eyebrow="OUR COLLECTION"
          heading="Explore Our Fresh Microgreens."
          description="Discover our selection of fresh microgreens, cultivated to bring flavour, colour and freshness to your meals."
          align="center"
          headingId="microgreens-heading"
          className="mb-14 sm:mb-16"
        />

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
