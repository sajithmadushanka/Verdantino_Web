import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";
import type { MicrogreenProduct } from "@/types/microgreens";

interface FeaturedMicrogreenProps {
  product: MicrogreenProduct;
}

export default function FeaturedMicrogreen({ product }: FeaturedMicrogreenProps) {
  return (
    <section
      aria-label="Featured Microgreen"
      className="relative overflow-hidden bg-mist py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="overflow-hidden rounded-3xl border border-border bg-white shadow-xl shadow-ink/5">
          <div className="grid items-center gap-0 lg:grid-cols-12">
            {/* Visual Column */}
            <div className="relative aspect-[4/3] w-full bg-canvas sm:aspect-[16/10] lg:col-span-6 lg:h-full lg:min-h-[460px]">
              <Image
                src={product.image}
                alt="Macro close-up of fresh Red Amaranth microgreens with crimson stems"
                fill
                className="object-cover"
              />
              <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-forest/90 px-3 py-1 text-xs font-semibold tracking-wider uppercase text-white backdrop-blur-md">
                <Sparkles className="h-3 w-3 text-botanical" aria-hidden="true" />
                <span>Featured Variety</span>
              </div>
            </div>

            {/* Content Column */}
            <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-6 lg:p-14">
              <p className="mb-3 text-xs font-semibold tracking-[0.4em] uppercase text-primary">
                FEATURED MICROGREEN
              </p>

              <h2 className="font-serif text-3xl font-medium leading-tight text-ink sm:text-4xl lg:text-5xl">
                Meet Red Amaranth.
              </h2>

              {product.scientificName && (
                <p className="mt-1 text-xs italic text-muted">
                  {product.scientificName}
                </p>
              )}

              <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
                Discover the vibrant appearance and distinctive character of Red
                Amaranth microgreens. A colourful addition to salads,
                sandwiches and beautifully prepared dishes.
              </p>

              {/* Characteristics highlights */}
              <div className="my-6 grid grid-cols-2 gap-4 border-y border-border py-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    Taste Profile
                  </p>
                  <p className="mt-1 text-sm font-medium text-ink">
                    Earthy &amp; mild spinach sweetness
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    Visual Character
                  </p>
                  <p className="mt-1 text-sm font-medium text-ink">
                    Vivid crimson stems &amp; soft leaves
                  </p>
                </div>
              </div>

              {/* Action */}
              <div className="flex items-center gap-4">
                <Button
                  href={`/fresh/${product.slug}`}
                  variant="primary"
                  className="py-3 px-8 text-sm font-semibold"
                >
                  <span>Discover Red Amaranth</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Link
                  href="/fresh/order/home"
                  className="text-sm font-medium text-muted transition-colors hover:text-primary"
                >
                  Order for Home &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
