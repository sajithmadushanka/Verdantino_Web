"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Minus, ArrowRight, ShieldCheck, ChefHat } from "lucide-react";
import type { MicrogreenProduct } from "@/types/microgreens";

interface ProductPurchaseProps {
  product: MicrogreenProduct;
}

export default function ProductPurchase({ product }: ProductPurchaseProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<number>(
    product.packageSizes?.[0] ?? 100
  );

  const isAvailable = product.status === "available";

  const handleIncrement = () => setQuantity((prev) => Math.min(prev + 1, 20));
  const handleDecrement = () => setQuantity((prev) => Math.max(prev - 1, 1));

  return (
    <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
      {/* Price & Package Size display */}
      <div className="flex items-center justify-between border-b border-border/60 pb-5">
        <div>
          <span className="text-xs uppercase tracking-wider text-muted font-medium">
            Package Size
          </span>
          <div className="mt-1 flex items-center gap-2">
            {product.packageSizes && product.packageSizes.length > 0 ? (
              product.packageSizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                    selectedSize === size
                      ? "bg-forest text-white"
                      : "bg-mist text-ink hover:bg-canvas"
                  }`}
                >
                  {size}g Pack
                </button>
              ))
            ) : (
              <span className="text-sm font-semibold text-ink">100g</span>
            )}
          </div>
        </div>

        {typeof product.price === "number" ? (
          <div className="text-right">
            <span className="text-xs uppercase tracking-wider text-muted font-medium">
              Price
            </span>
            <p className="mt-1 font-serif text-2xl font-semibold text-ink">
              LKR {(product.price * quantity).toLocaleString()}
            </p>
          </div>
        ) : (
          <div className="text-right">
            <span className="text-xs uppercase tracking-wider text-muted font-medium">
              Pricing
            </span>
            <p className="mt-1 text-sm font-medium text-forest">
              Quoted upon enquiry
            </p>
          </div>
        )}
      </div>

      {/* Quantity Selector */}
      <div className="my-5 flex items-center justify-between">
        <label htmlFor="quantity-input" className="text-sm font-medium text-ink">
          Quantity (Packs)
        </label>
        <div className="flex items-center rounded-xl border border-border bg-mist">
          <button
            type="button"
            onClick={handleDecrement}
            disabled={quantity <= 1 || !isAvailable}
            className="flex h-10 w-10 items-center justify-center text-ink transition-colors hover:bg-canvas disabled:opacity-40"
            aria-label="Decrease quantity"
          >
            <Minus className="h-4 w-4" />
          </button>
          <input
            id="quantity-input"
            type="text"
            readOnly
            value={quantity}
            className="w-12 bg-transparent text-center text-sm font-semibold text-ink focus:outline-none"
            aria-live="polite"
          />
          <button
            type="button"
            onClick={handleIncrement}
            disabled={quantity >= 20 || !isAvailable}
            className="flex h-10 w-10 items-center justify-center text-ink transition-colors hover:bg-canvas disabled:opacity-40"
            aria-label="Increase quantity"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Primary Action: Order for Home */}
      <div className="space-y-3">
        <Link
          href={`/fresh/order/home?product=${product.slug}&quantity=${quantity}&size=${selectedSize}`}
          className={`flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide text-white transition-all shadow-sm ${
            isAvailable
              ? "bg-primary hover:bg-botanical hover:shadow-md"
              : "pointer-events-none bg-muted/60"
          }`}
        >
          <span>{isAvailable ? "Order for Home" : "Currently Unavailable"}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>

        {/* Secondary Action: Restaurant Enquiry */}
        <Link
          href={`/fresh/order/restaurant?product=${product.slug}`}
          className="flex w-full items-center justify-center gap-2 rounded-full border border-border bg-white px-6 py-3 text-xs font-semibold tracking-wide text-ink transition-colors hover:border-forest hover:bg-mist hover:text-forest"
        >
          <ChefHat className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          <span>Need bulk or recurring supply for restaurants? Enquire here</span>
        </Link>
      </div>

      {/* Reassurance note */}
      <div className="mt-5 flex items-center justify-center gap-2 text-[11px] text-muted">
        <ShieldCheck className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
        <span>Freshly harvested upon order confirmation</span>
      </div>
    </div>
  );
}
