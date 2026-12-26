"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Clock,
  ExternalLink,
  Sprout,
  Youtube,
} from "lucide-react";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import ArticleCard from "@/components/education/ArticleCard";
import VideoCard from "@/components/education/VideoCard";
import { VERDANTINO_YOUTUBE_CHANNEL_URL } from "@/lib/youtube";
import type {
  Article,
  ContentType,
  EducationCategory,
  EducationCategoryId,
  KnowledgeItem,
} from "@/types/education";

interface EducationHubClientProps {
  categories: EducationCategory[];
  items: KnowledgeItem[];
  featuredArticle: Article;
}

type ContentTypeFilter = "all" | ContentType;

const contentTypeTabs: { id: ContentTypeFilter; label: string }[] = [
  { id: "all", label: "All Content" },
  { id: "article", label: "Articles" },
  { id: "video", label: "Videos" },
];

export default function EducationHubClient({
  categories,
  items,
  featuredArticle,
}: EducationHubClientProps) {
  const [selectedType, setSelectedType] = useState<ContentTypeFilter>("all");
  const [selectedCategory, setSelectedCategory] = useState<
    EducationCategoryId | "all"
  >("all");

  const filteredItems = items.filter((item) => {
    const matchesType =
      selectedType === "all" || item.contentType === selectedType;
    const matchesCategory =
      selectedCategory === "all" || item.categoryId === selectedCategory;
    return matchesType && matchesCategory;
  });

  const activeCategoryObj = categories.find((c) => c.id === selectedCategory);
  const hasVideos = items.some((item) => item.contentType === "video");

  const resetFilters = () => {
    setSelectedType("all");
    setSelectedCategory("all");
  };

  return (
    <>
      {/* Featured Article Spotlight */}
      <section
        id="featured-article"
        aria-labelledby="featured-article-heading"
        className="scroll-mt-20 bg-canvas px-6 py-16 sm:px-10 sm:py-20 lg:px-14"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <p className="mb-2 text-xs font-semibold tracking-[0.35em] uppercase text-primary">
              Featured Guide
            </p>
            <h2
              id="featured-article-heading"
              className="font-serif text-3xl font-medium text-ink sm:text-4xl"
            >
              Start With Our Essential Microgreens Guide
            </h2>
          </div>

          <article className="group overflow-hidden rounded-3xl border border-border bg-mist shadow-sm transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/8">
            <div className="grid items-stretch lg:grid-cols-12">
              <Link
                href={`/education/${featuredArticle.slug}`}
                className="relative min-h-[280px] overflow-hidden lg:col-span-6 lg:min-h-[400px]"
                aria-label={`Read ${featuredArticle.title}`}
              >
                <Image
                  src={featuredArticle.featuredImage}
                  alt={featuredArticle.featuredImageAlt}
                  fill
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>

              <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-6 lg:p-12">
                <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-muted">
                  <span className="inline-flex rounded-full bg-primary/15 px-3 py-1 text-[11px] font-semibold tracking-[0.2em] uppercase text-primary">
                    {featuredArticle.categoryName}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock
                      className="h-3.5 w-3.5 text-primary"
                      aria-hidden="true"
                    />
                    {featuredArticle.readingTime}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar
                      className="h-3.5 w-3.5 text-primary"
                      aria-hidden="true"
                    />
                    <time dateTime={featuredArticle.publishedAt}>
                      {featuredArticle.publishedDateFormatted}
                    </time>
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-2xl font-medium leading-snug text-ink sm:text-3xl lg:text-4xl">
                  <Link
                    href={`/education/${featuredArticle.slug}`}
                    className="transition-colors hover:text-primary"
                  >
                    {featuredArticle.title}
                  </Link>
                </h3>

                <p className="mt-4 text-base leading-relaxed text-muted">
                  {featuredArticle.description}
                </p>

                <div className="mt-8">
                  <Button
                    href={`/education/${featuredArticle.slug}`}
                    variant="primary"
                  >
                    Read Article
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Unified Knowledge Library */}
      <section
        id="articles"
        aria-labelledby="knowledge-library-heading"
        className="scroll-mt-20 border-t border-border/60 bg-mist px-6 py-16 sm:px-10 sm:py-20 lg:px-14"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Knowledge Library"
              heading="Explore Our Knowledge Library"
              description="Discover knowledge through articles and videos about plants, nutrition, gardening, and growing fresh food."
              headingId="knowledge-library-heading"
            />

            <a
              href={VERDANTINO_YOUTUBE_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-border bg-canvas px-5 py-2.5 text-xs font-semibold tracking-wide text-ink transition-colors hover:border-primary/40 hover:text-primary lg:self-end"
            >
              <Youtube className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>VERDANTINO on YouTube</span>
              <ExternalLink className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
            </a>
          </div>

          {/* Filters directly above results */}
          <div
            id="categories"
            className="mt-10 scroll-mt-24 space-y-5 rounded-2xl border border-border bg-canvas p-5 sm:p-6"
          >
            {/* Content-Type Filter */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div
                className="inline-flex flex-wrap gap-2"
                role="tablist"
                aria-label="Filter by content type"
              >
                {contentTypeTabs.map((tab) => {
                  const isSelected = selectedType === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedType(tab.id)}
                      className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-all duration-200 ${
                        isSelected
                          ? "bg-forest text-white shadow-sm"
                          : "border border-border bg-mist text-muted hover:border-primary/40 hover:text-ink"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <p className="text-xs font-medium text-muted">
                Showing {filteredItems.length}{" "}
                {filteredItems.length === 1 ? "resource" : "resources"}
              </p>
            </div>

            {/* Topic Category Filter */}
            <div className="border-t border-border/70 pt-4">
              <div
                className="flex flex-wrap gap-2"
                role="tablist"
                aria-label="Filter by educational category"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === "all"}
                  onClick={() => setSelectedCategory("all")}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                    selectedCategory === "all"
                      ? "bg-primary text-white shadow-sm"
                      : "border border-border bg-mist text-ink hover:border-primary/40 hover:text-primary"
                  }`}
                >
                  All Topics
                </button>

                {categories.map((cat) => {
                  const isSelected = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                        isSelected
                          ? "bg-primary text-white shadow-sm"
                          : "border border-border bg-mist text-ink hover:border-primary/40 hover:text-primary"
                      }`}
                    >
                      {cat.name}
                    </button>
                  );
                })}
              </div>

              {activeCategoryObj && (
                <p className="mt-3 text-sm text-muted">
                  <span className="font-medium text-ink">
                    {activeCategoryObj.name}:
                  </span>{" "}
                  {activeCategoryObj.description}
                </p>
              )}
            </div>
          </div>

          {/* Unified Results Grid */}
          <div className="mt-8">
            {filteredItems.length > 0 ? (
              <div
                className={`grid gap-8 sm:grid-cols-2 ${
                  filteredItems.length >= 3 ? "lg:grid-cols-3" : ""
                }`}
              >
                {filteredItems.map((item) =>
                  item.contentType === "article" ? (
                    <ArticleCard key={item.id} article={item} />
                  ) : (
                    <VideoCard key={item.id} video={item} />
                  )
                )}
              </div>
            ) : (
              <div className="rounded-2xl border border-border bg-canvas px-6 py-8 text-center sm:px-10 sm:py-10">
                <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-sage/25 text-primary">
                  {selectedType === "video" ? (
                    <Youtube className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <Sprout className="h-5 w-5" aria-hidden="true" />
                  )}
                </div>

                <h3 className="font-serif text-xl font-medium text-ink sm:text-2xl">
                  {selectedType === "video" && !hasVideos
                    ? "More lessons are growing!"
                    : `No Matching ${
                        selectedType === "video"
                          ? "Videos"
                          : selectedType === "article"
                            ? "Articles"
                            : "Resources"
                      } Yet`}
                </h3>

                <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-muted">
                  {selectedType === "video" && !hasVideos
                    ? "We're preparing more educational videos to help you learn about plants, nutrition, and growing your own food."
                    : activeCategoryObj
                      ? `We are currently preparing new resources in ${activeCategoryObj.name}. Try viewing all topics or all content types.`
                      : "No resources match the current filter selection."}
                </p>

                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <Button
                    onClick={resetFilters}
                    variant="outline"
                    className="px-5 py-2.5 text-xs sm:text-sm"
                  >
                    View All Content
                  </Button>
                  <a
                    href={VERDANTINO_YOUTUBE_CHANNEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-botanical sm:text-sm"
                  >
                    <Youtube className="h-4 w-4" aria-hidden="true" />
                    <span>Visit VERDANTINO YouTube</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
