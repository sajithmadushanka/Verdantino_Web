import ProductCard from "@/components/fresh/ProductCard";
import type { MicrogreenProduct } from "@/types/microgreens";

interface RelatedProductsProps {
  products: MicrogreenProduct[];
}

export default function RelatedProducts({ products }: RelatedProductsProps) {
  if (!products || products.length === 0) return null;

  return (
    <section aria-labelledby="related-heading" className="bg-canvas py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.3em] uppercase text-primary">
              EXPLORE MORE VARIETIES
            </p>
            <h2
              id="related-heading"
              className="mt-1 font-serif text-3xl font-medium text-ink sm:text-4xl"
            >
              Other Fresh Microgreens.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
