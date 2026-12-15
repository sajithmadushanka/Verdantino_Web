import SectionHeading from "@/components/ui/SectionHeading";

const steps = [
  {
    step: "01",
    title: "Seed Selection",
    subtitle: "Choosing Suitable Varieties",
    description:
      "Every harvest begins with selected seed varieties chosen specifically for high germination, robust stem development and distinct flavour profiles suitable for fresh microgreen cultivation.",
  },
  {
    step: "02",
    title: "Thoughtful Cultivation",
    subtitle: "Controlled Growing Environment",
    description:
      "Our microgreens are grown in a clean, attentively monitored indoor environment with optimized light cycles and balanced watering to foster tender, healthy and nutrient-dense growth.",
  },
  {
    step: "03",
    title: "Fresh Harvest",
    subtitle: "Peak Flavour & Immediate Care",
    description:
      "Harvested at the optimal young leaf stage to preserve peak crispness, vibrant pigments and natural moisture. Packed gently in food-safe containers for maximum freshness.",
  },
];

export default function GrowingProcess() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="scroll-mt-24 bg-mist py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        {/* Section Heading */}
        <SectionHeading
          eyebrow="OUR PHILOSOPHY"
          heading="Grown with care, from seed to harvest."
          description="We believe fresh food starts with thoughtful cultivation. Discover the care and attention behind VERDANTINO FRESH."
          align="center"
          headingId="process-heading"
          className="mb-14 sm:mb-16"
        />

        {/* 3-Step Cards */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((item) => (
            <div
              key={item.step}
              className="relative flex flex-col rounded-2xl border border-border bg-white p-8 shadow-sm transition-all duration-300 hover:border-primary/40 hover:shadow-md"
            >
              {/* Step Number */}
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-canvas text-forest font-serif text-2xl font-semibold border border-border">
                {item.step}
              </div>

              {/* Title & Subtitle */}
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                {item.subtitle}
              </p>
              <h3 className="mt-1 font-serif text-2xl font-medium text-ink">
                {item.title}
              </h3>

              {/* Description */}
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
