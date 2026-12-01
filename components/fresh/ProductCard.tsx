import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { MicrogreenProduct } from "@/types/microgreens";

interface ProductCardProps {
  product: MicrogreenProduct;
}

export default function ProductCard({ product }: ProductCardProps) {
  const isAvailable = product.status === "available";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5">
      {/* Product Image Container */}
      <Link
        href={`/fresh/${product.slug}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-mist"
        aria-label={`View details for ${product.name}`}
      >
        <Image
          src={product.image}
          alt={`${product.name} fresh microgreens`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Status Badge */}
        <div className="absolute top-3 left-3">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wider uppercase backdrop-blur-md ${
              isAvailable
                ? "bg-forest/90 text-white"
                : "bg-ink/75 text-white/90"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isAvailable ? "bg-botanical animate-pulse" : "bg-white/50"
              }`}
            />
            {product.status === "available"
              ? "Available"
              : product.status === "coming-soon"
              ? "Coming Soon"
              : "Sold Out"}
          </span>
        </div>

        {/* Package Size Badge */}
        {product.packageSizes && product.packageSizes.length > 0 && (
          <div className="absolute right-3 bottom-3">
            <span className="rounded-md border border-ink/10 bg-white/90 px-2 py-0.5 text-[11px] font-medium tracking-wide text-ink shadow-sm backdrop-blur-sm">
              {product.packageSizes.map((s) => `${s}g`).join(", ")}
            </span>
          </div>
        )}
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {/* Title & Subtitle / Scientific Name */}
        <div className="mb-2">
          <h3 className="font-serif text-2xl font-medium text-ink transition-colors group-hover:text-primary">
            <Link href={`/fresh/${product.slug}`}>{product.name}</Link>
          </h3>
          {product.subtitle ? (
            <p className="text-xs font-medium text-primary">
              {product.subtitle}
            </p>
          ) : (
            product.scientificName && (
              <p className="text-xs italic text-muted">
                {product.scientificName}
              </p>
            )
          )}
        </div>

        {/* Short Description */}
        <p className="mb-4 text-sm leading-relaxed text-muted line-clamp-3">
          {product.description}
        </p>

        {/* Price (if confirmed) */}
        {typeof product.price === "number" && (
          <div className="mb-4 text-sm font-semibold text-ink">
            LKR {product.price.toLocaleString()}{" "}
            <span className="text-xs font-normal text-muted">
              / {product.packageSizes?.[0] ?? 100}g
            </span>
          </div>
        )}

        {/* Footer CTA */}
        <div className="mt-auto pt-4 border-t border-border/60">
          <Link
            href={`/fresh/${product.slug}`}
            className="inline-flex w-full items-center justify-between text-sm font-semibold text-primary transition-colors hover:text-botanical"
          >
            <span>View Details</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
