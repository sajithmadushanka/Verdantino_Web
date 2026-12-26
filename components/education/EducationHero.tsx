import Image from "next/image";
import Button from "@/components/ui/Button";

export default function EducationHero() {
  return (
    <section
      aria-label="VERDANTINO EDUCATION hero"
      className="relative overflow-hidden bg-forest pt-32 pb-20 text-white sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32"
    >
      {/* Subtle organic background decoration */}
      <div
        className="pointer-events-none absolute -top-40 right-0 h-[600px] w-[600px] rounded-full bg-botanical/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-[-100px] h-[400px] w-[400px] rounded-full bg-sage/15 blur-2xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Content */}
          <div className="lg:col-span-7">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-sage" />
              <span className="text-xs font-semibold tracking-[0.3em] uppercase text-white/90">
                VERDANTINO EDUCATION
              </span>
            </div>

            <h1 className="font-serif text-4xl font-normal leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              Grow Your Knowledge. Grow Your World.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              Discover the fascinating world of plants, healthy food, gardening,
              and sustainable growing. We make learning about nature simple,
              practical, and enjoyable.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4 sm:mt-10">
              <Button
                href="#featured-article"
                variant="secondary"
                className="py-3 px-8 text-base font-semibold shadow-md"
              >
                Read Featured Guide
              </Button>
              <Button
                href="#categories"
                variant="outline-light"
                className="py-3 px-7 text-base"
              >
                Browse Topics
              </Button>
            </div>
          </div>

          {/* Botanical Visual */}
          <div className="lg:col-span-5">
            <div className="group relative overflow-hidden rounded-3xl border border-white/20 bg-white/5 p-3 shadow-2xl backdrop-blur-sm transition-transform duration-500 hover:scale-[1.01]">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-sage/10 sm:aspect-[16/11]">
                <Image
                  src="/images/education/microgreens/what-are-microgreens-tray.jpg"
                  alt="Lush young microgreens growing in a cultivation tray"
                  fill
                  priority
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-2 text-xs text-white/60">
                <span>Rooted in plant science</span>
                <span>Practical growing guides</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
