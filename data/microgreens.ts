/**
 * VERDANTINO FRESH — Centralized Microgreens Product Catalog
 *
 * Single source of truth for microgreen products.
 *
 * Rules:
 * - No invented prices or unsupported claims.
 * - Confirmed packaging size: 100g retail package.
 */

import type { MicrogreenProduct } from "@/types/microgreens";

export const microgreens: MicrogreenProduct[] = [
  {
    id: "red-amaranth",
    slug: "red-amaranth",
    name: "Red Amaranth",
    scientificName: "Amaranthus tricolor",
    description:
      "Vibrant magenta stems and delicate, velvety green-to-red leaves that bring striking visual contrast and subtle earthy sweetness to any culinary creation.",
    image: "/images/fresh/red-amaranth-placeholder.svg",
    status: "available",
    packageSizes: [100],
    taste: "Mild, earthy, delicate spinach-like undertones with a gentle sweetness.",
    texture: "Tender, soft, and delicate with a melt-in-mouth finish.",
    culinaryUses: [
      "Vibrant accent garnish for seafood and poultry",
      "Colourful lift in mixed botanical salads",
      "Artisan open-faced sandwiches and sourdough toasts",
      "Fine finishing for warm grain bowls and puréed soups",
    ],
    storageInstructions:
      "Keep refrigerated between 2°C – 5°C in the sealed container. Keep dry and wash gently only immediately prior to serving. Peak freshness within 5–7 days.",
    featured: true,
    growingNotes:
      "Cultivated with careful light cycle management to encourage intense natural anthocyanin pigment in the stems.",
  },
  {
    id: "sunflower",
    slug: "sunflower",
    name: "Sunflower",
    scientificName: "Helianthus annuus",
    description:
      "Substantial, succulent microgreens with plump cotyledons and crisp stems, offering an irresistibly rich, nutty flavour and satisfying crunch.",
    image: "/images/fresh/sunflower-placeholder.svg",
    status: "available",
    packageSizes: [100],
    taste: "Pleasantly nutty, rich, and reminiscent of freshly cracked raw sunflower seeds.",
    texture: "Crisp, juicy, and succulent with a robust bite.",
    culinaryUses: [
      "Hearty base or volume booster for raw salads",
      "Fresh green crunch in gourmet wraps and burgers",
      "Handcrafted pestos and blended green dressings",
      "Quick topping on avocado toasts and egg dishes",
    ],
    storageInstructions:
      "Store chilled in a well-ventilated container in your refrigerator crisper drawer. Best enjoyed within 7–10 days.",
    featured: false,
    growingNotes:
      "Grown from high-germination seed lots with controlled humidity to ensure juicy, tender stems.",
  },
  {
    id: "mung-bean",
    slug: "mung-bean",
    name: "Mung Bean",
    scientificName: "Vigna radiata",
    description:
      "Clean, crisp microgreens with delicate leaves and upright pale stems, delivering pristine refreshment and pleasant garden-fresh crunch.",
    image: "/images/fresh/mung-bean-placeholder.svg",
    status: "available",
    packageSizes: [100],
    taste: "Clean, sweet, mildly grassy, and exceptionally refreshing.",
    texture: "Crisp, snappy, and light.",
    culinaryUses: [
      "Finishing touch on warm noodle bowls and broths",
      "Crisp freshness in summer rolls and rice paper wraps",
      "Quick toss in light Asian-inspired salads",
      "Subtle crunch folded into omelettes or rice dishes",
    ],
    storageInstructions:
      "Refrigerate in original sealed packaging. Protect from excess moisture. Consume within 5–7 days.",
    featured: false,
    growingNotes:
      "Harvested precisely when young leaves unfold for optimal crispness and tenderness.",
  },
  {
    id: "pea-shoots",
    slug: "pea-shoots",
    name: "Pea Shoots",
    scientificName: "Pisum sativum",
    description:
      "Graceful tender shoots with delicate curling tendrils and emerald leaves, boasting the unmistakably sweet, fresh flavour of garden-plucked spring peas.",
    image: "/images/fresh/pea-shoots-placeholder.svg",
    status: "available",
    packageSizes: [100],
    taste: "Naturally sweet and bursting with fresh garden-pea flavour.",
    texture: "Tender, succulent leaves with crisp, delicate tendrils.",
    culinaryUses: [
      "Elegant garnish for handmade pastas and risottos",
      "Lightly wilted alongside seared scallops or fish",
      "Fresh, curly contrast atop spring vegetable salads",
      "Layered into artisan deli sandwiches and bagels",
    ],
    storageInstructions:
      "Store refrigerated in a breathable container. Avoid crushing delicate tendrils. Peak freshness within 6–8 days.",
    featured: false,
    growingNotes:
      "Grown with balanced air circulation to cultivate sturdy yet tender tendrils.",
  },
];

export function getAllMicrogreens(): MicrogreenProduct[] {
  return microgreens;
}

export function getMicrogreenBySlug(slug: string): MicrogreenProduct | undefined {
  return microgreens.find((item) => item.slug === slug);
}

export function getFeaturedMicrogreen(): MicrogreenProduct {
  return microgreens.find((item) => item.featured) ?? microgreens[0];
}

export function getRelatedMicrogreens(slug: string, limit = 3): MicrogreenProduct[] {
  return microgreens.filter((item) => item.slug !== slug).slice(0, limit);
}
