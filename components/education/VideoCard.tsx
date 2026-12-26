import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Play } from "lucide-react";
import { parseYouTubeUrl } from "@/lib/youtube";
import type { VideoEntry } from "@/types/education";

interface VideoCardProps {
  video: VideoEntry;
}

export default function VideoCard({ video }: VideoCardProps) {
  const parsed = parseYouTubeUrl(video.youtubeUrl);
  const thumbnailSrc = video.customThumbnail ?? parsed?.thumbnailUrl ?? "";

  if (!parsed || !thumbnailSrc) {
    return null;
  }

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-mist transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10">
      <Link
        href={`/education/videos/${video.slug}`}
        className="flex flex-1 flex-col"
        aria-label={`Watch ${video.title}`}
      >
        {/* 16:9 YouTube Thumbnail */}
        <div className="relative aspect-video w-full overflow-hidden bg-ink/10">
          <Image
            src={thumbnailSrc}
            alt={`${video.title} — VERDANTINO Education video`}
            fill
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Subtle dark scrim + centered play button */}
          <div className="absolute inset-0 bg-ink/20 transition-colors duration-300 group-hover:bg-ink/30" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest/90 text-white shadow-md backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary">
              <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
            </span>
          </div>

          {/* Content-type & category badges */}
          <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
            <span className="inline-flex rounded-full bg-ink/85 px-2.5 py-1 text-[10px] font-semibold tracking-[0.22em] uppercase text-white backdrop-blur-sm">
              VIDEO{parsed.isShort ? " • SHORT" : ""}
            </span>
            <span className="inline-flex rounded-full bg-forest/90 px-3 py-1 text-[10px] font-semibold tracking-[0.2em] uppercase text-white backdrop-blur-sm">
              {video.categoryName}
            </span>
          </div>
        </div>

        {/* Card body */}
        <div className="flex flex-1 flex-col p-6">
          <div className="mb-3 flex items-center gap-2 text-xs font-medium text-muted">
            {video.duration && (
              <>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  <span>{video.duration}</span>
                </span>
                <span aria-hidden="true" className="text-border">
                  &bull;
                </span>
              </>
            )}
            <time dateTime={video.publishedAt}>
              {video.publishedDateFormatted}
            </time>
          </div>

          <h3 className="font-serif text-xl font-medium leading-snug text-ink transition-colors group-hover:text-primary sm:text-2xl">
            {video.title}
          </h3>

          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
            {video.description}
          </p>

          <div className="mt-6 border-t border-border/80 pt-4">
            <span className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-all duration-200 group-hover:gap-3">
              Watch Video
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
