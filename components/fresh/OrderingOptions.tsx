import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Home, ChefHat } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

export default function OrderingOptions() {
  return (
    <section
      id="ordering-options"
      aria-labelledby="ordering-heading"
      className="scroll-mt-24 bg-canvas py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        {/* Section Heading */}
        <SectionHeading
          eyebrow="TAILORED EXPERIENCES"
          heading="Fresh microgreens for every table."
          description="Whether you're bringing fresh greens into your home or creating exceptional dishes in a professional kitchen, VERDANTINO FRESH is here to help."
          align="center"
          headingId="ordering-heading"
          className="mb-14 sm:mb-16"
        />

        {/* Dual Pathway Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
          {/* Card 1: For Your Home */}
          <div className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-white transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5">
            {/* Visual Container */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-mist">
              <Image
                src="/images/fresh/home-customer-placeholder.svg"
                alt="Fresh microgreens prepared in a home kitchen bowl"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1 text-xs font-semibold tracking-wide text-ink shadow-sm backdrop-blur-md">
                <Home className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                <span>Household Orders</span>
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col p-8 sm:p-10">
              <h3 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
                Freshness for your everyday meals.
              </h3>
              <p className="mt-3 text-base leading-relaxed text-muted">
                Discover fresh microgreens for your salads, sandwiches, wraps
                and everyday cooking. Straightforward ordering with convenient
                delivery right to your doorstep.
              </p>

              <div className="mt-8 pt-6 border-t border-border/70">
                <Link
                  href="/fresh/order/home"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold tracking-wide text-white transition-colors duration-200 hover:bg-botanical"
                >
                  <span>Order for Home</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Card 2: For Restaurants */}
          <div className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-white transition-all duration-300 hover:-translate-y-1 hover:border-forest/50 hover:shadow-xl hover:shadow-forest/5">
            {/* Visual Container */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink">
              <Image
                src="/images/fresh/restaurant-customer-placeholder.svg"
                alt="Chef carefully garnishing a restaurant dish with fresh microgreens"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-ink/90 px-3.5 py-1 text-xs font-semibold tracking-wide text-white shadow-sm backdrop-blur-md border border-white/20">
                <ChefHat className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
                <span>Culinary &amp; Commercial</span>
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col p-8 sm:p-10">
              <h3 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
                A fresh addition to your kitchen.
              </h3>
              <p className="mt-3 text-base leading-relaxed text-muted">
                Explore microgreens for professional kitchens, restaurants and
                culinary businesses. Reliable regular supply schedules, peak-harvest
                consistency, and direct chef communication.
              </p>

              <div className="mt-8 pt-6 border-t border-border/70">
                <Link
                  href="/fresh/order/restaurant"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-ink/30 bg-white px-7 py-3.5 text-sm font-semibold tracking-wide text-ink transition-colors duration-200 hover:border-primary hover:bg-mist hover:text-primary"
                >
                  <span>Restaurant Enquiries</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
