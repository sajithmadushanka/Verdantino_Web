import type { Metadata } from "next";
import FreshHero from "@/components/fresh/FreshHero";
import AvailableMicrogreens from "@/components/fresh/AvailableMicrogreens";
import FeaturedMicrogreen from "@/components/fresh/FeaturedMicrogreen";
import OrderingOptions from "@/components/fresh/OrderingOptions";
import GrowingProcess from "@/components/fresh/GrowingProcess";
import WhyFresh from "@/components/fresh/WhyFresh";
import FreshFinalCTA from "@/components/fresh/FreshFinalCTA";
import { getAllMicrogreens, getFeaturedMicrogreen } from "@/data/microgreens";

export const metadata: Metadata = {
  title: "VERDANTINO FRESH | Fresh Microgreens",
  description:
    "Discover fresh microgreens from VERDANTINO FRESH. Explore available varieties and order for your home or professional kitchen.",
  keywords: [
    "VERDANTINO FRESH",
    "fresh microgreens",
    "Salad Mix",
    "Emerald Fenugreek",
    "Sweet Bean",
    "Purple Mustard",
    "Ruby Amaranth",
    "Golden Bean",
    "household microgreens",
    "restaurant microgreens",
    "culinary microgreens",
  ],
  openGraph: {
    title: "VERDANTINO FRESH | Fresh Microgreens",
    description:
      "Discover fresh microgreens cultivated with care. Bring vibrant colours, fresh flavours and freshness to your everyday meals with VERDANTINO FRESH.",
    images: [
      {
        url: "/images/fresh/hero-placeholder.svg",
        width: 1200,
        height: 700,
        alt: "VERDANTINO FRESH microgreens",
      },
    ],
  },
};

export default function FreshLandingPage() {
  const products = getAllMicrogreens();
  const featuredProduct = getFeaturedMicrogreen();

  return (
    <main>
      {/* SECTION 02: Hero */}
      <FreshHero />

      {/* SECTION 03: Available Microgreens */}
      <AvailableMicrogreens products={products} />

      {/* SECTION 04: Featured Microgreen (Red Amaranth) */}
      <FeaturedMicrogreen product={featuredProduct} />

      {/* SECTION 05: Choose Your Ordering Experience */}
      <OrderingOptions />

      {/* SECTION 06: Our Growing Process */}
      <GrowingProcess />

      {/* SECTION 07: Why VERDANTINO FRESH? */}
      <WhyFresh />

      {/* SECTION 08: Final CTA */}
      <FreshFinalCTA />
    </main>
  );
}
