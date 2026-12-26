import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleReader from "@/components/education/ArticleReader";
import {
  getAdjacentArticles,
  getAllArticles,
  getArticleBySlug,
} from "@/data/education";

interface ArticlePageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return getAllArticles().map((article) => ({
    slug: article.slug,
  }));
}

export function generateMetadata({ params }: ArticlePageProps): Metadata {
  const article = getArticleBySlug(params.slug);
  if (!article) {
    return {
      title: "Article Not Found | VERDANTINO EDUCATION",
    };
  }

  return {
    title: `${article.shortTitle} | VERDANTINO EDUCATION`,
    description: article.description,
    keywords: article.keywords,
    openGraph: {
      title: article.title,
      description: article.description,
      type: "article",
      publishedTime: article.publishedAt,
      authors: [article.author],
      images: [
        {
          url: article.featuredImage,
          width: 2048,
          height: 1536,
          alt: article.featuredImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
      images: [article.featuredImage],
    },
  };
}

export default function EducationArticlePage({ params }: ArticlePageProps) {
  const article = getArticleBySlug(params.slug);
  if (!article) {
    notFound();
  }

  const { previous, next } = getAdjacentArticles(article.slug);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://verdantino.com";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    image: `${siteUrl}${article.featuredImage}`,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    author: {
      "@type": "Organization",
      name: article.author,
    },
    publisher: {
      "@type": "Organization",
      name: "VERDANTINO Eco Innovations",
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/images/logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteUrl}/education/${article.slug}`,
    },
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ArticleReader
        article={article}
        previousArticle={previous}
        nextArticle={next}
      />
    </main>
  );
}
