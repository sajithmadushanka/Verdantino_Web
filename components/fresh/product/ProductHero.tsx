import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Sparkles } from "lucide-react";
import type { MicrogreenProduct } from "@/types/microgreens";
import ProductPurchase from "@/components/fresh/product/ProductPurchase";

interface ProductHeroProps {
  product: MicrogreenProduct;
}

export default function ProductHero({ product }: ProductHeroProps) {
  const isAvailable = product.status === "available";

  return (
    <section className="bg-canvas pt-32 pb-16 sm:pt-36 sm:pb-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumbs"
          className="mb-8 flex items-center gap-2 text-xs font-medium text-muted sm:text-sm"
        >
          <Link href="/" className="transition-colors hover:text-ink">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-muted/60" aria-hidden="true" />
          <Link href="/fresh" className="transition-colors hover:text-ink">
            VERDANTINO FRESH
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-muted/60" aria-hidden="true" />
          <span className="font-semibold text-primary" aria-current="page">
            {product.name}
          </span>
        </nav>

        {/* Product Layout Grid */}
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Product Photography Column */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-border bg-mist shadow-lg shadow-ink/5">
              <Image
                src={product.image}
                alt={`${product.name} fresh microgreens detail`}
                fill
                priority
                className="object-cover"
              />

              {/* Status Badge */}
              <div className="absolute top-4 left-4">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold tracking-wider uppercase backdrop-blur-md ${
                    isAvailable
                      ? "bg-forest/90 text-white"
                      : "bg-ink/80 text-white"
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isAvailable ? "bg-botanical animate-pulse" : "bg-white/50"
                    }`}
                  />
                  {product.status === "available"
                    ? "In Stock & Fresh"
                    : product.status === "coming-soon"
                    ? "Coming Soon"
                    : "Unavailable"}
                </span>
              </div>

              {product.featured && (
                <div className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-ink shadow-sm backdrop-blur-md">
                  <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  <span>Featured Variety</span>
                </div>
              )}
            </div>
          </div>

          {/* Product Overview & Purchase Action Column */}
          <div className="flex flex-col lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.3em] uppercase text-primary">
              {product.category ?? "VERDANTINO MICROGREENS"}
            </p>

            <h1 className="mt-2 font-serif text-3xl font-medium text-ink sm:text-4xl lg:text-5xl">
              {product.name}
            </h1>

            {product.subtitle ? (
              <p className="mt-1 text-sm font-medium text-primary">
                {product.subtitle}
              </p>
            ) : (
              product.scientificName && (
                <p className="mt-1 text-sm italic text-muted">
                  {product.scientificName}
                </p>
              )
            )}

            <p className="mt-5 text-base leading-relaxed text-muted">
              {product.description}
            </p>

            {/* Interactive Ordering Panel */}
            <div className="mt-8">
              <ProductPurchase product={product} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
