import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  ChevronRight,
  Clock,
  ExternalLink,
  Youtube,
} from "lucide-react";
import Button from "@/components/ui/Button";
import ArticleCard from "@/components/education/ArticleCard";
import VideoCard from "@/components/education/VideoCard";
import {
  parseYouTubeUrl,
  VERDANTINO_YOUTUBE_CHANNEL_URL,
} from "@/lib/youtube";
import type { KnowledgeItem, VideoEntry } from "@/types/education";

interface VideoViewerProps {
  video: VideoEntry;
  relatedItems: KnowledgeItem[];
}

export default function VideoViewer({ video, relatedItems }: VideoViewerProps) {
  const parsed = parseYouTubeUrl(video.youtubeUrl);

  return (
    <>
      {/* Editorial Header Band */}
      <div className="bg-forest pt-28 pb-12 text-white sm:pt-32 sm:pb-14">
        <div className="mx-auto max-w-5xl px-6 sm:px-10 lg:px-14">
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
                  href="/education#articles"
                  className="transition-colors hover:text-white"
                >
                  {video.categoryName}
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-white/40" />
              </li>
              <li className="font-medium text-white" aria-current="page">
                {video.title}
              </li>
            </ol>
          </nav>

          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-white/80">
            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] uppercase text-white">
              VIDEO &bull; {video.categoryName}
            </span>
            {video.duration && (
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
                {video.duration}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
              <time dateTime={video.publishedAt}>
                {video.publishedDateFormatted}
              </time>
            </span>
          </div>

          <h1 className="mt-5 font-serif text-3xl font-normal leading-tight tracking-tight sm:text-5xl">
            {video.title}
          </h1>
        </div>
      </div>

      {/* Video Player & Details */}
      <section className="bg-canvas px-6 py-12 sm:px-10 sm:py-16 lg:px-14">
        <div className="mx-auto max-w-5xl">
          {parsed && (
            <div
              className={`mx-auto overflow-hidden rounded-3xl border border-border bg-ink shadow-lg ${
                parsed.isShort ? "max-w-[380px] aspect-[9/16]" : "aspect-video w-full"
              }`}
            >
              <iframe
                src={parsed.embedUrl}
                title={video.title}
                className="h-full w-full"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          )}

          {/* Description & YouTube Channel CTA */}
          <div className="mt-10 rounded-2xl border border-border bg-mist p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-medium text-ink">
              About This Video
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              {video.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-border/80 pt-6">
              <a
                href={VERDANTINO_YOUTUBE_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-botanical"
              >
                <Youtube className="h-4 w-4" aria-hidden="true" />
                <span>Subscribe on YouTube</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <Button href="/education#articles" variant="outline">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to Knowledge Library
              </Button>
            </div>
          </div>

          {/* Related Educational Content */}
          {relatedItems.length > 0 && (
            <section
              aria-labelledby="related-education-heading"
              className="mt-16 border-t border-border pt-12"
            >
              <p className="mb-2 text-xs font-semibold tracking-[0.35em] uppercase text-primary">
                Keep Learning
              </p>
              <h2
                id="related-education-heading"
                className="font-serif text-3xl font-medium text-ink"
              >
                Related Educational Content
              </h2>

              <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {relatedItems.map((item) =>
                  item.contentType === "article" ? (
                    <ArticleCard key={item.id} article={item} />
                  ) : (
                    <VideoCard key={item.id} video={item} />
                  )
                )}
              </div>
            </section>
          )}
        </div>
      </section>
    </>
  );
}
