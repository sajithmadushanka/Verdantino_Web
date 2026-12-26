/**
 * VERDANTINO EDUCATION — TypeScript Types
 */

export type EducationCategoryId =
  | "plant-science"
  | "microgreens"
  | "home-gardening"
  | "nutrition-healthy-food"
  | "growing-guides";

export interface EducationCategory {
  id: EducationCategoryId;
  name: string;
  description: string;
}

export interface ArticleImage {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
}

export interface ArticleCallout {
  title?: string;
  text: string;
  tone?: "sage" | "caution";
}

export interface ArticleSubsection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface ArticleSection {
  id: string;
  number: string;
  heading: string;
  paragraphs: string[];
  listIntro?: string;
  bullets?: string[];
  orderedList?: string[];
  subsections?: ArticleSubsection[];
  callout?: ArticleCallout;
  image?: ArticleImage;
  descriptionsIntro?: string;
  afterImageParagraphs?: string[];
  afterImageBullets?: string[];
  concludingParagraph?: string;
  linkCta?: {
    label: string;
    href: string;
    external?: boolean;
  };
}

export interface ArticleReference {
  id: number;
  title: string;
  source: string;
  url: string;
}

export type ContentType = "article" | "video";

export interface Article {
  id: string;
  contentType: "article";
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  introduction: string;
  categoryId: EducationCategoryId;
  categoryName: string;
  readingTime: string;
  publishedAt: string; // ISO date
  publishedDateFormatted: string;
  published: boolean;
  featuredImage: string;
  featuredImageAlt: string;
  author: string;
  keywords: string[];
  sections: ArticleSection[];
  references: ArticleReference[];
  closingMessage: string;
  closingSubtext: string;
}

export interface VideoEntry {
  id: string;
  contentType: "video";
  slug: string;
  title: string;
  description: string;
  categoryId: EducationCategoryId;
  categoryName: string;
  youtubeUrl: string;
  isShort?: boolean;
  customThumbnail?: string;
  duration?: string; // Only set when verified
  publishedAt: string; // ISO date
  publishedDateFormatted: string;
  published: boolean;
  keywords?: string[];
}

export type KnowledgeItem = Article | VideoEntry;
