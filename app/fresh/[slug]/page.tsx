import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllMicrogreens,
  getMicrogreenBySlug,
  getRelatedMicrogreens,
} from "@/data/microgreens";
import ProductHero from "@/components/fresh/product/ProductHero";
import ProductInformation from "@/components/fresh/product/ProductInformation";
import RelatedProducts from "@/components/fresh/product/RelatedProducts";

interface ProductPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  const products = getAllMicrogreens();
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export function generateMetadata({ params }: ProductPageProps): Metadata {
  const product = getMicrogreenBySlug(params.slug);

  if (!product) {
    return {
      title: "Product Not Found | VERDANTINO FRESH",
    };
  }

  return {
    title: `${product.name} Fresh Microgreens | VERDANTINO FRESH`,
    description: product.description,
    keywords: [
      product.name,
      product.subtitle ?? "",
      product.scientificName ?? "",
      "fresh microgreens",
      "VERDANTINO FRESH",
      "culinary microgreens",
    ].filter(Boolean),
    openGraph: {
      title: `${product.name} | VERDANTINO FRESH Microgreens`,
      description: product.description,
      images: [
        {
          url: product.image,
          width: 800,
          height: 600,
          alt: `${product.name} fresh microgreens`,
        },
      ],
    },
  };
}

export default function ProductDetailPage({ params }: ProductPageProps) {
  const product = getMicrogreenBySlug(params.slug);

  if (!product) {
    notFound();
  }

  const related = getRelatedMicrogreens(product.slug, 3);

  return (
    <main>
      <ProductHero product={product} />
      <ProductInformation product={product} />
      <RelatedProducts products={related} />
    </main>
  );
}
