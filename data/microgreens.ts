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
    id: "sweet-bean",
    slug: "sweet-bean",
    name: "Sweet Bean",
    scientificName: "Vigna unguiculata",
    description:
      "Fresh bean microgreens with slender upright stems and soft, oval young leaves — mild, clean, and subtly sweet with a gentle legume character distinct from ordinary sprouts.",
    image: "/images/fresh/product/sweet-been-product-img.png",
    status: "available",
    packageSizes: [50],
    taste: "Mild, clean, and gently sweet with a subtle fresh legume note.",
    texture: "Soft, tender, and smooth with lightly succulent young stems.",
    culinaryUses: [
      "Delicate garnish for clear broths and light soups",
      "Fresh layer in rice bowls and grain salads",
      "Mild, clean topping for open-faced sandwiches and flatbreads",
      "Gentle addition to stir-fried vegetables and noodle dishes",
    ],
    nutritionalHighlights: [
      "Provides naturally occurring plant-based nutrients found in young legume greens.",
      "Contributes a variety of naturally occurring minerals to the diet.",
      "Offers a fresh, green way to add diversity to everyday meals.",
    ],
    storageInstructions:
      "Keep refrigerated in a sealed container. Protect from excess moisture. Consume within 5–7 days of harvest for best freshness.",
    featured: false,
    growingNotes:
      "Grown from been seed under controlled indoor conditions and harvested at the young true-leaf stage for its mild, fresh flavour and tender texture.",
  },

  {
    id: "purple-mustard",
    slug: "purple-mustard",
    name: "Purple Mustard",
    scientificName: "Brassica juncea",
    description:
      "Distinctive purple-toned mustard microgreens featuring rich burgundy stems and delicate purple-tinged cotyledons with subtle green edges. Their vibrant appearance is complemented by a characteristic mustard warmth and clean, peppery bite.",
    image: "/images/fresh/product/mustard-product-img.png",
    status: "available",
    packageSizes: [50],
    taste:
      "Bold, pleasantly peppery, and distinctly mustardy, delivering a lively warmth characteristic of the mustard family.",
    texture:
      "Tender yet crisp, with delicate leaves and succulent young stems.",
    culinaryUses: [
      "Striking colourful garnish for salads and charcuterie boards",
      "Peppery addition to fresh salads and mixed greens",
      "Vibrant topping for burgers, sandwiches, wraps, and flatbreads",
      "Colourful accent for grain bowls, cheese plates, and savoury dishes",
    ],
    nutritionalHighlights: [
      "Contains naturally occurring glucosinolates, characteristic bioactive compounds of the mustard family.",
      "Features naturally occurring plant pigments responsible for its distinctive purple coloration.",
      "Provides naturally occurring vitamins, minerals, and other beneficial plant compounds found in leafy greens.",
    ],
    storageInstructions:
      "Keep refrigerated in a sealed container. Keep leaves dry and wash gently only immediately before serving. Best enjoyed within 5–7 days.",
    featured: false,
    growingNotes:
      "Cultivated from Brassica juncea mustard seeds in a controlled indoor growing environment. Harvested at the young microgreen stage to preserve its delicate purple-toned foliage, fresh mustard aroma, and characteristic peppery flavour.",
  },

  {
    id: "ruby-amaranth",
    slug: "ruby-amaranth",
    name: "Ruby Amaranth",
    scientificName: "Amaranthus tricolor",
    description:
      "Striking red amaranth microgreens with vivid ruby-to-magenta stems and soft, velvety leaves shading from green to deep red-purple — visually dramatic and gently earthy in flavour.",
    image: "/images/fresh/product/amaranth-product-img.png",
    status: "available",
    packageSizes: [50],
    taste: "Mild, earthy, and delicately sweet with subtle spinach-like undertones.",
    texture: "Tender and soft with a smooth, melt-in-mouth leaf quality.",
    culinaryUses: [
      "Visually striking garnish for fine-dining plated dishes",
      "Colourful lift in botanical salads and spring mixes",
      "Accent on artisan open-faced sandwiches and gourmet toasts",
      "Elegant finishing touch for warm grain bowls and chilled soups",
    ],
    nutritionalHighlights: [
      "Contains naturally occurring plant pigments responsible for its distinctive red-purple colouring.",
      "Provides plant compounds including carotenoids and chlorophyll.",
      "Adds colourful, nutrient-containing leafy greens to everyday meals.",
    ],
    storageInstructions:
      "Keep refrigerated between 2°C – 5°C in a sealed container. Keep dry and wash gently only immediately prior to serving. Best enjoyed within 5–7 days.",
    featured: true,
    growingNotes:
      "Grown under carefully managed light conditions that support the natural betalain pigmentation responsible for the vivid ruby-to-magenta colouring in the stems and leaves.",
  },
  {
    id: "emerald-fenugreek",
    slug: "emerald-fenugreek",
    name: "Emerald Fenugreek",
    scientificName: "Trigonella foenum-graecum",
    description:
      "Fresh fenugreek microgreens with rounded, vivid green trifoliate leaves and slender upright stems, carrying the characteristic warm, slightly bitter aroma and mild maple-like undertone of fenugreek.",
    image: "/images/fresh/product/fenugreek-product-img.png",
    status: "available",
    packageSizes: [50],
    taste: "Warm, mildly bitter, and gently aromatic with a characteristic fenugreek note and subtle sweetness.",
    texture: "Tender and lightly firm with a pleasant, fresh bite.",
    culinaryUses: [
      "Aromatic garnish for lentil dishes, dahls, and spiced rice",
      "Fresh herbal accent on flatbreads and stuffed wraps",
      "Flavourful addition to grain salads and legume bowls",
      "Distinctive finishing green for south Asian-inspired preparations",
    ],
    nutritionalHighlights: [
      "Provides naturally occurring plant protein found in young fenugreek greens.",
      "Contains vitamin C and naturally occurring minerals, including potassium.",
      "Offers a distinctive source of plant-derived nutrients for everyday meals.",
    ],
    storageInstructions:
      "Refrigerate in a sealed container. Protect from excess moisture. Consume within 5–7 days. The characteristic aroma of fenugreek is natural and intensifies as the microgreens mature.",
    featured: false,
    growingNotes:
      "Cultivated from fenugreek seed in a clean indoor environment and harvested at the young cotyledon to first true leaf stage, when the distinctive aroma and mild bitterness are at a pleasant balance.",
  },

  {
    id: "golden-bean",
    slug: "golden-bean",
    name: "Golden Bean",
    scientificName: "Vigna radiata",
    description:
      "Fresh green gram microgreens featuring vibrant green stems and delicate, softly opened leaves — offering a mild, subtly sweet flavour with gentle nutty undertones and a tender, succulent texture.",
    image: "/images/fresh/product/golden-been-product-img.png",
    status: "available",
    packageSizes: [50],
    taste: "Mild, fresh, and subtly sweet with delicate nutty undertones.",
    texture: "Tender, juicy stems with soft leaves and a lightly crisp bite.",
    culinaryUses: [
      "Fresh addition to botanical salads and seasonal greens",
      "Nutritious topping for rice bowls, noodles, and grain dishes",
      "Fresh garnish for sandwiches, wraps, and artisan toasts",
      "Finishing touch for stir-fries and savoury vegetable dishes",
    ],
    nutritionalHighlights: [
      "Provides plant-based protein as part of a balanced diet.",
      "Contains naturally occurring vitamins and minerals.",
      "Provides dietary fibre and beneficial plant compounds.",
      "Adds fresh, nutrient-containing greens to everyday meals.",
    ],
    storageInstructions:
      "Keep refrigerated between 2°C – 5°C in a sealed container. Keep dry and wash gently only immediately prior to serving. Best enjoyed within 5–7 days.",
    featured: false,
    growingNotes:
      "Grown under carefully managed blackout and light conditions to encourage strong stem development and healthy green leaf formation. Harvested young for a tender texture and fresh flavour.",
  },

  {
    id: "salad-mix",
    slug: "salad-mix",
    name: "Salad Mix",
    subtitle: "Seasonal Microgreens Blend",
    category: "VERDANTINO FRESH",
    description:
      "Discover a vibrant selection of freshly harvested microgreens in one convenient mix. Each batch features a carefully selected combination of varieties, bringing together diverse natural colours, delicate textures, and distinctive flavour profiles. Our rotating seasonal blend offers a fresh and versatile addition to salads, sandwiches, wraps, grain bowls, and everyday meals. The varieties included may change depending on seasonal availability and harvest conditions.",
    image: "/images/fresh/product/salad-mix-product-img.png",
    status: "available",
    packageSizes: [50],
    seasonalSelection: {
      heading: "Seasonal Selection",
      subtitle:
        "A rotating selection of fresh microgreens, chosen according to availability.",
      points: [
        "Carefully Selected Varieties",
        "Freshly Harvested",
        "Naturally Diverse Colours",
        "Changing Seasonal Combinations",
      ],
      note: "A rotating selection of freshly harvested microgreens, bringing together natural colours, distinctive flavours, and diverse textures. The combination may vary between batches based on cultivation progress, harvest availability, and quality.",
    },
    highlights: [
      "A rotating selection of fresh microgreens.",
      "A colourful combination of natural botanical tones.",
      "Diverse flavours and textures.",
      "Freshly cultivated in a controlled indoor growing environment.",
      "Versatile for salads and everyday culinary creations.",
    ],
    taste:
      "An evolving flavour experience combining the distinctive characteristics of the microgreens selected for each seasonal batch, from mild and fresh notes to peppery and earthy characteristics.",
    texture:
      "A varied combination of delicate shoots, tender leaves, and crisp young stems, offering an interesting texture in every serving.",
    culinaryUses: [
      "Fresh garden salads and mixed green salads.",
      "Sandwiches, burgers, and wraps.",
      "Grain bowls and nourishing lunch bowls.",
      "Colourful garnishes for savoury dishes.",
      "Fresh toppings for avocado toast and everyday meals.",
    ],
    nutritionalHighlights: [
      "Provides a diverse combination of naturally occurring plant compounds.",
      "Contains naturally occurring vitamins and minerals found in microgreens.",
      "Combines different botanical varieties with their own nutritional characteristics.",
    ],
    storageInstructions:
      "Keep refrigerated between 2°C – 5°C in a sealed container. Keep leaves dry and wash gently only immediately before serving. Best enjoyed within 5–7 days.",
    featured: false,
    growingNotes:
      "Carefully cultivated in a controlled indoor growing environment and harvested fresh at the microgreen stage. Each seasonal blend is prepared using varieties available at their optimal harvest stage.",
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
  if (limit <= 0) return [];

  const currentIndex = microgreens.findIndex((item) => item.slug === slug);
  const rotated =
    currentIndex >= 0
      ? [...microgreens.slice(currentIndex + 1), ...microgreens.slice(0, currentIndex)]
      : microgreens.filter((item) => item.slug !== slug);

  const mix = rotated.find((item) => item.slug === "salad-mix");
  if (!mix || limit >= rotated.length) {
    return rotated.slice(0, limit);
  }

  const rotatedOthers = rotated.filter((item) => item.slug !== "salad-mix");
  return [...rotatedOthers.slice(0, limit - 1), mix];
}
