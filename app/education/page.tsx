import type { Metadata } from "next";
import EducationHero from "@/components/education/EducationHero";
import EducationHubClient from "@/components/education/EducationHubClient";
import {
  educationCategories,
  getAllKnowledgeItems,
  getFeaturedArticle,
} from "@/data/education";

export const metadata: Metadata = {
  title: "VERDANTINO EDUCATION | Grow Your Knowledge. Grow Your World.",
  description:
    "Discover the fascinating world of plants, healthy food, gardening, and sustainable growing with VERDANTINO EDUCATION.",
  keywords: [
    "VERDANTINO EDUCATION",
    "microgreens guide",
    "plant science",
    "home gardening Sri Lanka",
    "sustainable growing",
    "nutrition and healthy food",
  ],
  openGraph: {
    title: "VERDANTINO EDUCATION | Grow Your Knowledge. Grow Your World.",
    description:
      "Discover the fascinating world of plants, healthy food, gardening, and sustainable growing. Simple, practical, and enjoyable learning.",
    type: "website",
    images: [
      {
        url: "/images/education/microgreens/sunflower-microgreens-harvest.jpg",
        width: 2048,
        height: 1536,
        alt: "VERDANTINO EDUCATION — Freshly harvested microgreens",
      },
    ],
  },
};

export default function EducationPage() {
  const allItems = getAllKnowledgeItems();
  const featuredArticle = getFeaturedArticle();

  return (
    <main>
      <EducationHero />
      <EducationHubClient
        categories={educationCategories}
        items={allItems}
        featuredArticle={featuredArticle}
      />
    </main>
  );
}
