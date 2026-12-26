import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import type { Article } from "@/types/education";

interface ArticleCardProps {
  article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-mist transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10">
      <Link
        href={`/education/${article.slug}`}
        className="relative aspect-[16/10] overflow-hidden"
        aria-label={`Read ${article.title}`}
      >
        <Image
          src={article.featuredImage}
          alt={article.featuredImageAlt}
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
          <span className="inline-flex rounded-full bg-ink/80 px-2.5 py-1 text-[10px] font-semibold tracking-[0.22em] uppercase text-white backdrop-blur-sm">
            ARTICLE
          </span>
          <span className="inline-flex rounded-full bg-forest/90 px-3 py-1 text-[10px] font-semibold tracking-[0.2em] uppercase text-white backdrop-blur-sm">
            {article.categoryName}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center gap-2 text-xs font-medium text-muted">
          <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          <span>{article.readingTime}</span>
          <span aria-hidden="true" className="text-border">&bull;</span>
          <time dateTime={article.publishedAt}>
            {article.publishedDateFormatted}
          </time>
        </div>

        <h3 className="font-serif text-xl font-medium leading-snug text-ink sm:text-2xl">
          <Link
            href={`/education/${article.slug}`}
            className="transition-colors hover:text-primary"
          >
            {article.title}
          </Link>
        </h3>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
          {article.description}
        </p>

        <div className="mt-6 border-t border-border/80 pt-4">
          <Link
            href={`/education/${article.slug}`}
            className="group/link inline-flex items-center gap-2 text-sm font-medium text-primary transition-all duration-200 hover:gap-3"
          >
            Read More
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
