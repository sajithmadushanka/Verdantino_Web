import type { Metadata } from "next";
import { notFound } from "next/navigation";
import VideoViewer from "@/components/education/VideoViewer";
import {
  getPublishedVideos,
  getRelatedKnowledgeItems,
  getVideoBySlug,
} from "@/data/education";
import { parseYouTubeUrl } from "@/lib/youtube";

interface VideoPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return getPublishedVideos().map((video) => ({
    slug: video.slug,
  }));
}

export function generateMetadata({ params }: VideoPageProps): Metadata {
  const video = getVideoBySlug(params.slug);
  if (!video) {
    return {
      title: "Video Not Found | VERDANTINO EDUCATION",
    };
  }

  const parsed = parseYouTubeUrl(video.youtubeUrl);
  const thumbnail = video.customThumbnail ?? parsed?.thumbnailUrl;

  return {
    title: `${video.title} | VERDANTINO EDUCATION`,
    description: video.description,
    keywords: video.keywords,
    openGraph: {
      title: video.title,
      description: video.description,
      type: "video.other",
      images: thumbnail
        ? [
            {
              url: thumbnail,
              width: 480,
              height: 360,
              alt: video.title,
            },
          ]
        : undefined,
    },
  };
}

export default function EducationVideoPage({ params }: VideoPageProps) {
  const video = getVideoBySlug(params.slug);
  if (!video) {
    notFound();
  }

  const parsed = parseYouTubeUrl(video.youtubeUrl);
  const relatedItems = getRelatedKnowledgeItems(video.id, video.categoryId, 3);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://verdantino.com";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.title,
    description: video.description,
    thumbnailUrl: video.customThumbnail ?? parsed?.thumbnailUrl,
    uploadDate: video.publishedAt,
    embedUrl: parsed?.embedUrl,
    contentUrl: parsed?.watchUrl,
    publisher: {
      "@type": "Organization",
      name: "VERDANTINO Eco Innovations",
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/images/logo.png`,
      },
    },
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <VideoViewer video={video} relatedItems={relatedItems} />
    </main>
  );
}
