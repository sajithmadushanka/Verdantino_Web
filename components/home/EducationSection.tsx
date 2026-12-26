/**
 * VERDANTINO — Homepage Education Section
 *
 * Unlocks VERDANTINO EDUCATION on the main homepage with an editorial
 * introduction and a featured article card leading to /education and
 * /education/what-are-microgreens.
 */

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, BookOpen } from "lucide-react";
import Button from "@/components/ui/Button";
import { getFeaturedArticle } from "@/data/education";

export default function EducationSection() {
  const featured = getFeaturedArticle();

  return (
    <section
      id="education"
      aria-labelledby="education-home-heading"
      className="scroll-mt-20 border-t border-border/60 bg-mist px-6 py-24 sm:px-10 sm:py-32 lg:px-14"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column — Editorial intro & CTA */}
          <div className="lg:col-span-6">
            <p className="mb-4 text-xs font-semibold tracking-[0.4em] uppercase text-primary">
              LEARN &bull; EXPLORE &bull; GROW
            </p>

            <h2
              id="education-home-heading"
              className="font-serif text-4xl font-medium leading-tight text-ink sm:text-5xl"
            >
              Discover the Science Behind Growing.
            </h2>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Explore plants, nutrition, gardening, and the science of growing
              your own food. Learn something new and bring more nature into your
              everyday life.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button href="/education" variant="primary">
                Explore VERDANTINO Education
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          {/* Right column — Featured Educational Article Card */}
          <div className="lg:col-span-6">
            <article className="group overflow-hidden rounded-2xl border border-border bg-canvas transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10">
              <Link
                href={`/education/${featured.slug}`}
                className="block relative aspect-[16/10] overflow-hidden"
                aria-label={`Read ${featured.shortTitle}`}
              >
                <Image
                  src={featured.featuredImage}
                  alt={featured.featuredImageAlt}
                  fill
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-forest/90 px-3.5 py-1 text-[10px] font-semibold tracking-[0.25em] uppercase text-white backdrop-blur-sm">
                    <BookOpen className="h-3 w-3" aria-hidden="true" />
                    {featured.categoryName}
                  </span>
                </div>
              </Link>

              <div className="p-6 sm:p-8">
                <div className="mb-3 flex items-center gap-3 text-xs font-medium text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    {featured.readingTime}
                  </span>
                  <span aria-hidden="true" className="text-border">&bull;</span>
                  <span>Featured Guide</span>
                </div>

                <h3 className="font-serif text-2xl font-medium leading-snug text-ink sm:text-3xl">
                  <Link
                    href={`/education/${featured.slug}`}
                    className="transition-colors hover:text-primary"
                  >
                    {featured.shortTitle}
                  </Link>
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  {featured.description}
                </p>

                <div className="mt-6 pt-5 border-t border-border/80 flex items-center justify-between">
                  <Button
                    href={`/education/${featured.slug}`}
                    variant="outline"
                    className="px-6 py-2.5 text-sm"
                  >
                    Read Article
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
