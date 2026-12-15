import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import HouseholdOrderForm from "@/components/fresh/order/HouseholdOrderForm";
import { getAllMicrogreens } from "@/data/microgreens";

export const metadata: Metadata = {
  title: "Order Fresh Microgreens for Home | VERDANTINO FRESH",
  description:
    "Order freshly cultivated microgreens for your household salads, sandwiches and cooking. Simple selection and convenient WhatsApp delivery ordering.",
};

export default function HouseholdOrderPage() {
  const products = getAllMicrogreens();

  return (
    <main className="bg-canvas pt-32 pb-24 sm:pt-36 sm:pb-32">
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
            Household Orders
          </span>
        </nav>

        {/* Page Header */}
        <div className="mb-12 max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-primary">
            HOUSEHOLD ORDERS
          </p>
          <h1 className="mt-2 font-serif text-3xl font-medium text-ink sm:text-5xl">
            Fresh microgreens for your home.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Choose your favourite varieties and tell us what you&apos;d like to
            order. Freshly harvested and delivered to your doorstep.
          </p>
        </div>

        {/* Order Form wrapped in Suspense for useSearchParams */}
        <Suspense
          fallback={
            <div className="py-20 text-center text-sm text-muted">
              Loading order experience...
            </div>
          }
        >
          <HouseholdOrderForm products={products} />
        </Suspense>
      </div>
    </main>
  );
}
