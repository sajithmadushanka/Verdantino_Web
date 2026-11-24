import SectionHeading from "@/components/ui/SectionHeading";
import { Sprout, Clock, UtensilsCrossed, Compass } from "lucide-react";

const values = [
  {
    icon: Sprout,
    title: "Carefully Cultivated",
    description:
      "We approach cultivation with care and attention at every stage — from seed placement to climate regulation and gentle handling.",
  },
  {
    icon: Clock,
    title: "Freshness-Focused",
    description:
      "Our focus is on providing fresh microgreens harvested at their prime, reaching household tables and professional kitchens with vitality intact.",
  },
  {
    icon: UtensilsCrossed,
    title: "Naturally Versatile",
    description:
      "Microgreens effortlessly elevate everyday meals — adding visual appeal, vibrant color, tender textures, and distinct flavor notes.",
  },
  {
    icon: Compass,
    title: "Grown with Purpose",
    description:
      "We believe fresh food should be accessible, enjoyable and thoughtfully cultivated, connecting growers and consumers with transparent practices.",
  },
];

export default function WhyFresh() {
  return (
    <section
      id="why-fresh"
      aria-labelledby="why-fresh-heading"
      className="scroll-mt-24 bg-canvas py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        {/* Section Heading */}
        <SectionHeading
          eyebrow="WHY VERDANTINO FRESH"
          heading="Small greens. A fresh perspective."
          description="Discover what guides our commitment to quality, freshness and thoughtful cultivation."
          align="center"
          headingId="why-fresh-heading"
          className="mb-14 sm:mb-16"
        />

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => {
            const Icon = v.icon;
            return (
              <div
                key={v.title}
                className="group flex flex-col rounded-2xl border border-border bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-mist text-forest transition-colors duration-200 group-hover:bg-forest group-hover:text-white">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-xl font-medium text-ink">
                  {v.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {v.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
