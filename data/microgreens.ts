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
    image: "/images/fresh/sweet-bean-placeholder.svg",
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
    id: "green-mustard",
    slug: "green-mustard",
    name: "Green Mustard",
    scientificName: "Brassica juncea",
    description:
      "Vibrant, emerald-green mustard microgreens with slender upright stems and spade-shaped young leaves, delivering a characteristic mustard warmth and clean peppery bite.",
    image: "/images/fresh/green-mustard-placeholder.svg",
    status: "available",
    packageSizes: [50],
    taste: "Warm, distinctly mustardy, and pleasantly peppery — characteristic of the Brassica family.",
    texture: "Crisp and firm with a satisfying snap.",
    culinaryUses: [
      "Bold, peppery garnish for cold cuts and charcuterie boards",
      "Flavour-forward addition to mixed green salads",
      "Sharp, lively topping for burgers, wraps, and flatbreads",
      "Accent green for cheese plates and grain bowls",
    ],
    nutritionalHighlights: [
      "Contains naturally occurring glucosinolates, characteristic compounds of the mustard family.",
      "Provides plant pigments including chlorophyll and carotenoids.",
      "Offers naturally occurring vitamins and minerals found in leafy greens.",
    ],
    storageInstructions:
      "Keep refrigerated in a sealed container. Keep leaves dry and wash gently only immediately before serving. Best enjoyed within 5–7 days.",
    featured: false,
    growingNotes:
      "Cultivated from mustard seed in a controlled indoor growing environment and harvested at the young microgreen stage to capture its characteristic mustard aroma and peppery flavour.",
  },
  {
    id: "ruby-amaranth",
    slug: "ruby-amaranth",
    name: "Ruby Amaranth",
    scientificName: "Amaranthus tricolor",
    description:
      "Striking red amaranth microgreens with vivid ruby-to-magenta stems and soft, velvety leaves shading from green to deep red-purple — visually dramatic and gently earthy in flavour.",
    image: "/images/fresh/ruby-amaranth-placeholder.svg",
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
    image: "/images/fresh/emerald-fenugreek-placeholder.svg",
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
