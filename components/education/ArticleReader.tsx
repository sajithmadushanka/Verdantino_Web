import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronRight,
  Clock,
  ExternalLink,
  Info,
  ShieldAlert,
  Sprout,
} from "lucide-react";
import Button from "@/components/ui/Button";
import ReadingProgress from "@/components/education/ReadingProgress";
import TableOfContents, {
  type TocItem,
} from "@/components/education/TableOfContents";
import type { Article } from "@/types/education";

interface ArticleReaderProps {
  article: Article;
  previousArticle: Article | null;
  nextArticle: Article | null;
}

export default function ArticleReader({
  article,
  previousArticle,
  nextArticle,
}: ArticleReaderProps) {
  const tocItems: TocItem[] = [
    ...article.sections.map((s) => ({
      id: s.id,
      number: s.number,
      title: s.heading,
    })),
    {
      id: "recommended-references",
      number: String(article.sections.length + 1).padStart(2, "0"),
      title: "Recommended References",
    },
  ];

  return (
    <>
      <ReadingProgress />

      {/* Top editorial header band */}
      <div className="bg-forest pt-28 pb-14 text-white sm:pt-32 sm:pb-16">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-white/70 sm:text-sm">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-white/40" />
              </li>
              <li>
                <Link
                  href="/education"
                  className="transition-colors hover:text-white"
                >
                  Education
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-white/40" />
              </li>
              <li>
                <Link
                  href="/education#categories"
                  className="transition-colors hover:text-white"
                >
                  {article.categoryName}
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-white/40" />
              </li>
              <li className="font-medium text-white" aria-current="page">
                {article.shortTitle}
              </li>
            </ol>
          </nav>

          {/* Meta badges */}
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-white/80">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] uppercase text-white">
              {article.categoryName}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
              {article.readingTime}
            </span>
            <span aria-hidden="true" className="text-white/30">
              &bull;
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
              <time dateTime={article.publishedAt}>
                {article.publishedDateFormatted}
              </time>
            </span>
          </div>

          {/* Article H1 */}
          <h1 className="mt-5 max-w-4xl font-serif text-3xl font-normal leading-tight tracking-tight sm:text-5xl lg:text-[52px]">
            {article.title}
          </h1>

          {/* Lead introduction */}
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-white/80 sm:text-lg">
            {article.introduction}
          </p>
        </div>
      </div>

      {/* Main Article Body + Sticky TOC */}
      <article className="bg-canvas px-6 py-14 sm:px-10 sm:py-20 lg:px-14">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_350px] lg:gap-12 xl:gap-16">
            {/* Main Article Column (~68% width on desktop) */}
            <div className="min-w-0">
              <div className="w-full max-w-[72ch]">
                {/* Article Sections */}
                <div className="space-y-14 sm:space-y-16">
                  {article.sections.map((section) => (
                    <section
                      key={section.id}
                      id={section.id}
                      aria-labelledby={`${section.id}-heading`}
                      className="scroll-mt-28 border-b border-border/70 pb-12 last:border-b-0 last:pb-0"
                    >
                      <p className="mb-2 text-xs font-semibold tracking-[0.3em] uppercase text-primary">
                        Section {section.number}
                      </p>
                      <h2
                        id={`${section.id}-heading`}
                        className="font-serif text-3xl font-medium leading-snug text-ink sm:text-4xl"
                      >
                        {section.heading}
                      </h2>

                      {/* Introductory paragraphs */}
                      <div className="mt-5 space-y-5 text-base leading-[1.8] text-ink/90 sm:text-[17px]">
                        {section.paragraphs.map((p, idx) => (
                          <p key={idx}>{p}</p>
                        ))}
                      </div>

                      {/* Section image (100% width of article column, natural 3:2 ratio) */}
                      {section.image && (
                        <figure className="my-8 overflow-hidden rounded-2xl border border-border bg-mist">
                          <div className="relative aspect-[3/2] w-full overflow-hidden">
                            <Image
                              src={section.image.src}
                              alt={section.image.alt}
                              fill
                              sizes="(max-width: 1023px) 100vw, 720px"
                              className="object-cover"
                            />
                          </div>
                          {section.image.caption && (
                            <figcaption className="px-5 py-3 text-xs leading-relaxed text-muted">
                              {section.image.caption}
                            </figcaption>
                          )}
                        </figure>
                      )}

                      {/* Optional list intro */}
                      {section.listIntro && (
                        <p className="mt-6 text-base leading-[1.8] text-ink/90 sm:text-[17px]">
                          {section.listIntro}
                        </p>
                      )}

                      {/* Ordered list */}
                      {section.orderedList && (
                        <ol className="mt-5 grid gap-2.5 sm:grid-cols-2">
                          {section.orderedList.map((item, idx) => (
                            <li
                              key={item}
                              className="flex items-center gap-3 rounded-xl border border-border bg-mist px-4 py-3 text-sm font-medium text-ink"
                            >
                              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-semibold text-primary">
                                {idx + 1}
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ol>
                      )}

                      {/* Bullet list */}
                      {section.bullets && (
                        <ul className="mt-5 space-y-3">
                          {section.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-3 text-base leading-[1.75] text-ink/90"
                            >
                              <span
                                className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                                aria-hidden="true"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Subsections */}
                      {section.subsections && (
                        <div className="mt-8 space-y-6">
                          {section.subsections.map((sub) => (
                            <div
                              key={sub.heading}
                              className="rounded-2xl border border-border/80 bg-mist p-6"
                            >
                              <h3 className="font-serif text-xl font-medium text-ink sm:text-2xl">
                                {sub.heading}
                              </h3>
                              {sub.paragraphs && (
                                <div className="mt-3 space-y-3 text-base leading-[1.75] text-muted">
                                  {sub.paragraphs.map((sp, sIdx) => (
                                    <p key={sIdx}>{sp}</p>
                                  ))}
                                </div>
                              )}
                              {sub.bullets && (
                                <ul className="mt-4 space-y-2">
                                  {sub.bullets.map((sb) => (
                                    <li
                                      key={sb}
                                      className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/90 sm:text-base"
                                    >
                                      <span
                                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-botanical"
                                        aria-hidden="true"
                                      />
                                      <span>{sb}</span>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Optional descriptions intro */}
                      {section.descriptionsIntro && (
                        <p className="mt-7 text-base leading-[1.8] text-ink/90 sm:text-[17px]">
                          {section.descriptionsIntro}
                        </p>
                      )}

                      {/* Post-image bullets & paragraphs */}
                      {section.afterImageBullets && (
                        <ul className="mt-5 space-y-3">
                          {section.afterImageBullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-3 text-base leading-[1.75] text-ink/90"
                            >
                              <span
                                className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                                aria-hidden="true"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {section.afterImageParagraphs && (
                        <div className="mt-6 space-y-5 text-base leading-[1.8] text-ink/90 sm:text-[17px]">
                          {section.afterImageParagraphs.map((p, idx) => (
                            <p key={idx}>{p}</p>
                          ))}
                        </div>
                      )}

                      {/* Concluding paragraph */}
                      {section.concludingParagraph && (
                        <p className="mt-6 text-base leading-[1.8] text-ink/90 sm:text-[17px]">
                          {section.concludingParagraph}
                        </p>
                      )}

                      {/* Optional inline CTA */}
                      {section.linkCta && (
                        <div className="mt-7 flex flex-wrap items-center gap-4">
                          <Button href={section.linkCta.href} variant="primary">
                            {section.linkCta.label}
                            <ArrowRight
                              className="h-4 w-4"
                              aria-hidden="true"
                            />
                          </Button>
                          <a
                            href="https://wa.me/94743135906"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-ink/25 px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-primary hover:text-primary"
                          >
                            Contact via WhatsApp
                            <ExternalLink
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </a>
                        </div>
                      )}

                      {/* Brand-coloured callout block */}
                      {section.callout && (
                        <div
                          className={`mt-8 rounded-2xl border-l-4 p-6 ${
                            section.callout.tone === "caution"
                              ? "border-primary bg-mist"
                              : "border-botanical bg-mist"
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            {section.callout.tone === "caution" ? (
                              <ShieldAlert
                                className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                                aria-hidden="true"
                              />
                            ) : (
                              <Info
                                className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                                aria-hidden="true"
                              />
                            )}
                            <div>
                              {section.callout.title && (
                                <p className="text-sm font-semibold tracking-wide text-ink">
                                  {section.callout.title}
                                </p>
                              )}
                              <p className="mt-1.5 text-sm leading-relaxed text-muted sm:text-base">
                                {section.callout.text}
                              </p>
                            </div>
                          </div>
                        </div>
                      )}
                    </section>
                  ))}
                </div>

                {/* Recommended Scientific References */}
                <section
                  id="recommended-references"
                  aria-labelledby="references-heading"
                  className="mt-16 scroll-mt-28 rounded-2xl border border-border bg-mist p-6 sm:p-8"
                >
                  <p className="mb-2 text-xs font-semibold tracking-[0.3em] uppercase text-primary">
                    Sources &amp; Further Reading
                  </p>
                  <h2
                    id="references-heading"
                    className="font-serif text-2xl font-medium text-ink sm:text-3xl"
                  >
                    Recommended References
                  </h2>
                  <p className="mt-2 text-sm text-muted">
                    For readers who want to explore the scientific research and
                    food-safety guidance further:
                  </p>

                  <ol className="mt-6 space-y-4">
                    {article.references.map((ref) => (
                      <li key={ref.id} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-semibold text-primary">
                          {ref.id}
                        </span>
                        <div>
                          <a
                            href={ref.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:text-forest sm:text-base"
                          >
                            <span>{ref.title}</span>
                            <ExternalLink
                              className="h-3.5 w-3.5 shrink-0"
                              aria-hidden="true"
                            />
                          </a>
                          <p className="mt-0.5 text-xs text-muted">
                            {ref.source}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </section>

                {/* VERDANTINO Brand Closing Message */}
                <section
                  aria-label="VERDANTINO closing message"
                  className="mt-14 rounded-3xl bg-forest px-8 py-12 text-center text-white sm:px-12 sm:py-14"
                >
                  <div className="mx-auto mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-sage">
                    <Sprout className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="font-serif text-2xl font-medium leading-snug sm:text-3xl">
                    {article.closingMessage}
                  </p>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/75 sm:text-base">
                    {article.closingSubtext}
                  </p>
                  <div className="mt-8 flex flex-wrap justify-center gap-4">
                    <Button href="/education" variant="secondary">
                      Explore More from VERDANTINO Education
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                </section>

                {/* Previous / Next Article Navigation (renders when additional articles exist) */}
                {(previousArticle || nextArticle) && (
                  <nav
                    aria-label="Adjacent articles"
                    className="mt-12 grid gap-4 border-t border-border pt-10 sm:grid-cols-2"
                  >
                    {previousArticle ? (
                      <Link
                        href={`/education/${previousArticle.slug}`}
                        className="group rounded-2xl border border-border bg-mist p-5 transition-colors hover:border-primary/40"
                      >
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-muted">
                          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                          Previous Article
                        </span>
                        <p className="mt-2 font-serif text-lg font-medium text-ink group-hover:text-primary">
                          {previousArticle.shortTitle}
                        </p>
                      </Link>
                    ) : (
                      <div />
                    )}

                    {nextArticle && (
                      <Link
                        href={`/education/${nextArticle.slug}`}
                        className="group rounded-2xl border border-border bg-mist p-5 text-right transition-colors hover:border-primary/40"
                      >
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-muted">
                          Next Article
                          <ArrowRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </span>
                        <p className="mt-2 font-serif text-lg font-medium text-ink group-hover:text-primary">
                          {nextArticle.shortTitle}
                        </p>
                      </Link>
                    )}
                  </nav>
                )}
              </div>
            </div>

            {/* Right Sidebar: Collapsible on mobile (order-first), Sticky on desktop */}
            <div className="order-first min-w-0 lg:order-none lg:sticky lg:top-28 lg:self-start">
              <TableOfContents items={tocItems} />
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
