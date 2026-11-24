import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import RestaurantEnquiryForm from "@/components/fresh/order/RestaurantEnquiryForm";
import { getAllMicrogreens } from "@/data/microgreens";

export const metadata: Metadata = {
  title: "Restaurant & Culinary Microgreens Supply | VERDANTINO FRESH",
  description:
    "Supply fresh microgreens for professional kitchens, restaurants, and culinary venues. Reliable cultivation, chef consultations, and bespoke supply schedules.",
};

export default function RestaurantOrderPage() {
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
            Restaurant &amp; Culinary Enquiries
          </span>
        </nav>

        {/* Page Header */}
        <div className="mb-12 max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-primary">
            COMMERCIAL &amp; CULINARY SUPPLY
          </p>
          <h1 className="mt-2 font-serif text-3xl font-medium text-ink sm:text-5xl">
            Fresh microgreens for professional kitchens.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Bring freshness, vibrant colour and culinary versatility to your
            menu with VERDANTINO FRESH. We partner with chefs, restaurants and
            hospitality kitchens for tailored harvest schedules and consistent
            quality.
          </p>
        </div>

        {/* Enquiry Form wrapped in Suspense for useSearchParams */}
        <Suspense
          fallback={
            <div className="py-20 text-center text-sm text-muted">
              Loading commercial enquiry experience...
            </div>
          }
        >
          <RestaurantEnquiryForm products={products} />
        </Suspense>
      </div>
    </main>
  );
}
