import Button from "@/components/ui/Button";

export default function FreshFinalCTA() {
  return (
    <section
      aria-label="Fresh Final CTA"
      className="bg-forest py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="relative mx-auto max-w-3xl text-center">
          {/* Eyebrow */}
          <p className="mb-4 text-xs font-semibold tracking-[0.4em] uppercase text-sage">
            START YOUR FRESH JOURNEY
          </p>

          {/* Heading */}
          <h2 className="font-serif text-4xl font-normal leading-tight sm:text-5xl lg:text-6xl">
            Bring something fresh to your table.
          </h2>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            Discover the possibilities of fresh microgreens with VERDANTINO
            FRESH. Cultivated with care for your home or restaurant kitchen.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button
              href="#microgreens"
              variant="secondary"
              className="py-3 px-8 text-base font-semibold shadow-md"
            >
              Explore Our Microgreens
            </Button>
            <Button
              href="#ordering-options"
              variant="outline-light"
              className="py-3 px-8 text-base"
            >
              Order Now
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
