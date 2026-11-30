import { Utensils, Refrigerator, Sparkles, Sprout, Heart } from "lucide-react";
import type { MicrogreenProduct } from "@/types/microgreens";

interface ProductInformationProps {
  product: MicrogreenProduct;
}

export default function ProductInformation({ product }: ProductInformationProps) {
  return (
    <section aria-label="Product Specifications" className="bg-mist py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Taste & Texture Card */}
          {(product.taste || product.texture) && (
            <div className="flex flex-col rounded-2xl border border-border bg-white p-7 shadow-sm">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-canvas text-forest">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl font-medium text-ink">
                Taste &amp; Texture
              </h3>

              {product.taste && (
                <div className="mt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    Flavour
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {product.taste}
                  </p>
                </div>
              )}

              {product.texture && (
                <div className="mt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    Mouthfeel
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {product.texture}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Culinary Uses Card */}
          {product.culinaryUses && product.culinaryUses.length > 0 && (
            <div className="flex flex-col rounded-2xl border border-border bg-white p-7 shadow-sm">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-canvas text-forest">
                <Utensils className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl font-medium text-ink">
                Culinary Uses
              </h3>
              <p className="mt-1 text-xs text-muted">
                How to incorporate this variety into meals
              </p>

              <ul className="mt-4 space-y-2.5" role="list">
                {product.culinaryUses.map((use, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-muted"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{use}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Nutritional Highlights Card */}
          {product.nutritionalHighlights && product.nutritionalHighlights.length > 0 && (
            <div className="flex flex-col rounded-2xl border border-border bg-white p-7 shadow-sm">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-canvas text-forest">
                <Heart className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl font-medium text-ink">
                Nutritional Highlights
              </h3>
              <p className="mt-1 text-xs text-muted">
                Plant nutrients &amp; variety
              </p>

              <ul className="mt-4 space-y-2.5" role="list">
                {product.nutritionalHighlights.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-muted"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Storage & Shelf Life Card */}
          {product.storageInstructions && (
            <div className="flex flex-col rounded-2xl border border-border bg-white p-7 shadow-sm">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-canvas text-forest">
                <Refrigerator className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl font-medium text-ink">
                Storage &amp; Care
              </h3>
              <p className="mt-1 text-xs text-muted">
                Maintaining freshness and crispness
              </p>

              <p className="mt-4 text-sm leading-relaxed text-muted">
                {product.storageInstructions}
              </p>

              {product.growingNotes && (
                <div className="mt-5 border-t border-border pt-4">
                  <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                    <Sprout className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Cultivation Note</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {product.growingNotes}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
