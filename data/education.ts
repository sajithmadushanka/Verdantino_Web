/**
 * VERDANTINO EDUCATION — Content & Category Data
 *
 * Single source of truth for educational categories and published articles.
 * Keeping content separate from presentation components makes it easy to
 * publish new articles without modifying page templates.
 */

import type {
  Article,
  EducationCategory,
  EducationCategoryId,
  KnowledgeItem,
  VideoEntry,
} from "@/types/education";
import { parseYouTubeUrl } from "@/lib/youtube";

export const educationCategories: EducationCategory[] = [
  {
    id: "plant-science",
    name: "Plant Science",
    description:
      "Understand plant biology, germination, light, and how growing environments shape plant health.",
  },
  {
    id: "microgreens",
    name: "Microgreens",
    description:
      "Everything about growing, harvesting, storing, and enjoying nutrient-rich microgreens.",
  },
  {
    id: "home-gardening",
    name: "Home Gardening",
    description:
      "Practical approaches to cultivating fresh herbs and greens in apartments, balconies, and small spaces.",
  },
  {
    id: "nutrition-healthy-food",
    name: "Nutrition & Healthy Food",
    description:
      "Explore the science behind plant nutrients, whole foods, and bringing fresh greens into daily meals.",
  },
  {
    id: "growing-guides",
    name: "Growing Guides",
    description:
      "Step-by-step cultivation guides, substrate selection, and responsible harvesting practices.",
  },
];

export const articles: Article[] = [
  {
    id: "article-what-are-microgreens",
    contentType: "article",
    slug: "what-are-microgreens",
    title:
      "What Are Microgreens? A Complete Beginner's Guide to Growing, Eating and Understanding Microgreens in Sri Lanka",
    shortTitle: "What Are Microgreens?",
    description:
      "Discover what microgreens are, their nutritional benefits, popular varieties in Sri Lanka, food safety considerations, and how you can grow your own at home.",
    introduction:
      "Discover what microgreens are, why they're becoming popular, their nutritional benefits, how to use them in everyday meals, and how you can grow your own at home.",
    categoryId: "microgreens",
    categoryName: "Microgreens",
    readingTime: "8 min read",
    publishedAt: "2026-12-25",
    publishedDateFormatted: "December 25, 2026",
    published: true,
    featuredImage:
      "/images/education/microgreens/sunflower-microgreens-harvest.jpg",
    featuredImageAlt:
      "Freshly harvested sunflower microgreens arranged on a white ceramic plate",
    author: "VERDANTINO Education",
    keywords: [
      "what are microgreens",
      "microgreens Sri Lanka",
      "growing microgreens at home",
      "microgreens nutrition",
      "VERDANTINO Education",
      "VERDANTINO FRESH",
      "indoor growing Sri Lanka",
    ],
    sections: [
      {
        id: "what-are-microgreens",
        number: "01",
        heading: "What Are Microgreens?",
        paragraphs: [
          "As the name suggests, microgreens are small, young vegetable and herb plants harvested at an early stage of growth.",
        ],
        image: {
          src: "/images/education/microgreens/what-are-microgreens-tray.jpg",
          alt: "Fresh green microgreens growing densely in a shallow cultivation tray",
          caption:
            "Young microgreen seedlings harvested just as their first true leaves begin to develop.",
          width: 1536,
          height: 2048,
        },
        afterImageParagraphs: [
          "Unlike fully grown vegetables, microgreens are usually harvested when their first true leaves begin to develop. Depending on the plant variety and growing conditions, this generally takes around 7–14 days after germination, although some varieties need more time.",
          "Microgreens are commonly grown in shallow trays using growing mediums such as coco peat, coco coir, or other suitable substrates.",
          "One interesting thing about microgreens is that you don't need a large garden to grow them. A small space near a window, balcony, or suitable indoor growing area can be enough to get started.",
          "Imagine growing fresh, colourful greens right inside your home and adding them to your everyday meals. That's one of the reasons microgreens are becoming an interesting food choice around the world.",
        ],
      },
      {
        id: "why-are-microgreens-important",
        number: "02",
        heading: "Why Are Microgreens Important?",
        paragraphs: [
          "Microgreens are more than just small, attractive plants used to decorate restaurant dishes. They can provide concentrated amounts of certain vitamins, minerals, and other beneficial plant compounds.",
          "Research has found that some microgreens contain higher concentrations of particular nutrients compared with their mature counterparts. However, the nutritional difference depends on the plant variety, growing conditions, and the nutrient being measured.",
          "For example, red cabbage microgreens have been studied for their vitamin C and other antioxidant compounds.",
          "Rather than replacing your regular vegetables, microgreens can be a useful addition to a balanced diet.",
        ],
        callout: {
          title: "Everyday Value",
          text: "A little green can bring something valuable to your everyday plate — adding colour, fresh flavour, and plant nutrients alongside your regular vegetables.",
          tone: "sage",
        },
      },
      {
        id: "varieties-in-sri-lanka",
        number: "03",
        heading: "What Varieties of Microgreens Are Available in Sri Lanka?",
        paragraphs: [
          "There are many types of seeds that can be used to grow microgreens. In Sri Lanka, several varieties are suitable for home growing and commercial cultivation.",
        ],
        image: {
          src: "/images/education/microgreens/varieties-trays.jpg",
          alt: "Hands holding a black tray of vibrant microgreens surrounded by different microgreen varieties",
          caption:
            "Different seed varieties produce distinct colours, textures, and flavours.",
          width: 678,
          height: 452,
        },
        listIntro: "Some commonly grown or suitable varieties include:",
        orderedList: [
          "Mung Bean",
          "Cowpea",
          "Radish",
          "Amaranth",
          "Fenugreek",
          "Sunflower",
          "Mustard",
          "Chia",
          "Green Pea",
          "Coriander",
        ],
        descriptionsIntro:
          "Each variety has its own flavour, colour, texture, growing period, and nutritional profile. For example:",
        afterImageBullets: [
          "Red Amaranth: Known for its beautiful reddish-purple colour and mild flavour.",
          "Radish: Offers a slightly spicy and peppery taste.",
          "Sunflower: Has a fresh, crunchy texture.",
          "Fenugreek: Provides a distinctive, slightly bitter flavour.",
          "Mustard: Has a pleasant spicy taste.",
        ],
        concludingParagraph:
          "This diversity makes microgreens interesting because you can experiment with different flavours, textures, and colours in your everyday meals. You can even combine different varieties to create your own microgreen mix!",
      },
      {
        id: "are-microgreens-grown-using-chemicals",
        number: "04",
        heading: "Are Microgreens Grown Using Chemicals?",
        paragraphs: [
          "This is a common question, especially for people who are trying microgreens for the first time.",
        ],
        image: {
          src: "/images/education/microgreens/harvesting-microgreens.jpg",
          alt: "Hands carefully harvesting fresh microgreens from a cultivation tray using clean scissors",
          caption:
            "Clean water, quality seeds, and hygienic harvesting are central to responsible microgreen cultivation.",
          width: 800,
          height: 533,
        },
        afterImageParagraphs: [
          "Microgreens do not necessarily require pesticides or chemical fertilisers to grow. They can be cultivated in a controlled environment using quality seeds, clean water, a suitable growing medium, and sufficient light.",
          "During their early growth, seedlings use nutrients stored inside the seed to support their initial development. They also need water, light, and suitable growing conditions.",
          "However, it's important to understand that not every microgreen is automatically chemical-free. Seed treatments, growing inputs, and possible contamination need to be considered.",
          "If you are growing microgreens at home, choose seeds suitable for food production and maintain good hygiene throughout the growing process. The goal is simple: fresh food, responsible growing practices, and safe harvesting.",
        ],
      },
      {
        id: "health-benefits-of-microgreens",
        number: "05",
        heading: "What Are the Health Benefits of Microgreens?",
        image: {
          src: "/images/education/microgreens/culinary-plating.jpg",
          alt: "Plated meal garnished with vibrant red and green microgreens",
          caption:
            "Mixing different varieties brings diverse colours, flavours, and plant compounds to everyday meals.",
          width: 790,
          height: 520,
        },
        paragraphs: [
          "One of the most interesting things about microgreens is their nutritional value. Depending on the variety, microgreens can contain several important nutrients, including:",
        ],
        bullets: [
          "Vitamin C: Supports normal immune system function and helps the body produce collagen.",
          "Vitamin E: Helps protect cells from oxidative damage.",
          "Vitamin K: Plays an important role in normal blood clotting and bone health.",
          "Vitamin A precursors: Certain microgreens contain beta-carotene, which the body can convert into vitamin A.",
          "Minerals: Some varieties provide minerals such as potassium, calcium, and iron.",
          "Plant compounds: Microgreens can contain antioxidants and other beneficial phytochemicals.",
        ],
        afterImageParagraphs: [
          "Not every variety contains the same nutrients. For example, red cabbage, coriander, and radish microgreens have different nutritional profiles.",
          "A 2012 scientific study published in the Journal of Agricultural and Food Chemistry examined 25 varieties of microgreens and found considerable differences in their vitamin and carotenoid concentrations (Xiao et al., 2012; USDA ARS).",
          "This is why eating different varieties can help bring more nutritional diversity to your meals.",
        ],
        callout: {
          title: "A Balanced Perspective",
          text: "Remember, microgreens are not medicine, and they cannot replace a balanced diet or medical treatment. They are simply one more way to include nutritious plant foods in your everyday meals.",
          tone: "sage",
        },
      },
      {
        id: "who-can-enjoy-microgreens",
        number: "06",
        heading: "Who Can Enjoy Microgreens?",
        image: {
          src: "/images/education/microgreens/everyday-meals.jpg",
          alt: "Woman enjoying a fresh slice of pizza topped with vibrant microgreens",
          caption:
            "Microgreens fit naturally into everyday meals — from restaurant plates to home kitchens.",
          width: 1080,
          height: 1080,
        },
        paragraphs: [
          "Microgreens are versatile and can be enjoyed by different people in different ways.",
        ],
        subsections: [
          {
            heading: "1. Restaurants and chefs",
            paragraphs: [
              "Restaurants can use microgreens to bring fresh colours, flavours, and textures to their dishes. For restaurants in Sri Lanka, microgreens can also introduce customers to a new food experience while giving chefs more creative possibilities.",
            ],
            bullets: [
              "Garnishing main dishes",
              "Adding them to sandwiches and burgers",
              "Mixing them into salads",
              "Decorating soups",
              "Adding them to wraps and other food presentations",
            ],
          },
          {
            heading: "2. Households and families",
            paragraphs: [
              "You don't need to visit a restaurant to enjoy microgreens. You can add them to everyday meals at home. For example, try adding a handful of fresh microgreens to a sandwich, omelette, salad, or rice dish.",
            ],
          },
          {
            heading: "3. Children and young learners",
            paragraphs: [
              "Growing microgreens at home can also be an interesting learning experience for children. They can observe how a tiny seed develops into a young plant within a short period. It is a simple way to introduce children to plants, nature, and where food comes from.",
            ],
          },
        ],
      },
      {
        id: "safe-to-eat-every-day",
        number: "07",
        heading: "Is It Safe to Eat Microgreens Every Day?",
        paragraphs: [
          "Generally, healthy adults can enjoy properly grown, handled, and stored microgreens as part of their daily diet. You can add them to different meals rather than eating the same variety every day.",
        ],
        image: {
          src: "/images/education/microgreens/microgreens-plate-varieties.jpg",
          alt: "Four distinct varieties of freshly harvested microgreens arranged on a plate",
          caption:
            "Rotating different varieties keeps meals interesting while supporting variety in your diet.",
          width: 921,
          height: 614,
        },
        listIntro: "For example:",
        bullets: [
          "Add radish microgreens to your sandwich.",
          "Add sunflower microgreens to your salad.",
          "Add red amaranth to your rice and curry.",
          "Use fenugreek microgreens in a wrap.",
        ],
        afterImageParagraphs: [
          "However, there are a few things to remember. Microgreens are often eaten raw, so food hygiene is important. Contamination can occur through seeds, water, growing mediums, harvesting equipment, or handling.",
          "Always choose a reliable source, keep them refrigerated, and rinse them under clean running water before eating.",
        ],
        callout: {
          title: "Food Safety Note for Vulnerable Groups",
          text: "People who are pregnant, older adults, young children, and those with weakened immune systems should be particularly careful with raw microgreens because of the risk of foodborne illness. They should seek appropriate food-safety guidance and consider thoroughly cooked greens instead.",
          tone: "caution",
        },
      },
      {
        id: "get-microgreens-in-sri-lanka",
        number: "08",
        heading: "How Can You Get Microgreens in Sri Lanka?",
        paragraphs: [
          "The good news is that you don't necessarily need to spend money buying microgreens. You can grow them yourself! You only need a few basic things:",
        ],
        bullets: [
          "Good-quality seeds suitable for growing microgreens",
          "A shallow growing tray",
          "A suitable growing medium, such as coco peat",
          "Clean water",
          "Sufficient natural light or suitable grow lights",
        ],
        afterImageParagraphs: [
          "Even if you live in an apartment with limited space, you can start with one or two small trays.",
          "At VERDANTINO, we believe growing your own food should be an accessible and enjoyable experience. That's why we also share educational content to help people understand plants, growing techniques, and healthy food. You can follow our educational content, learn the basics, and try growing your first microgreens at home.",
          "Prefer to enjoy them without growing them yourself? You can also explore our fresh microgreens through VERDANTINO FRESH. We currently offer home delivery around Kelaniya, Kiribathgoda, and Wattala. If you're in these areas and interested in trying fresh microgreens, contact VERDANTINO FRESH through WhatsApp — we'd be happy to help you get started!",
        ],
        linkCta: {
          label: "Explore VERDANTINO FRESH",
          href: "/fresh",
        },
      },
      {
        id: "reasons-to-be-careful",
        number: "09",
        heading: "Are There Any Reasons to Be Careful When Eating Microgreens?",
        paragraphs: [
          "Although microgreens can be a nutritious addition to your meals, there are a few things worth considering.",
        ],
        subsections: [
          {
            heading: "1. Food hygiene",
            paragraphs: [
              "Always purchase microgreens from a reliable source. Make sure they are grown, harvested, packaged, and stored hygienically.",
            ],
          },
          {
            heading: "2. Food allergies",
            paragraphs: [
              "Some microgreens come from plants that may cause allergies in certain people. If you have a known seed or plant allergy, check the variety before eating it.",
            ],
          },
          {
            heading: "3. Digestive sensitivity",
            paragraphs: [
              "Some varieties contain dietary fibre and other plant compounds that may cause discomfort in people with sensitive digestive systems. Start with small portions if you are trying an unfamiliar variety.",
            ],
          },
          {
            heading: "4. Pregnancy and vulnerable groups",
            paragraphs: [
              "Pregnant women should be particularly careful about raw microgreens because of possible foodborne contamination. This is a food-safety consideration, not because all microgreens are inherently harmful during pregnancy. Cooked greens are a safer alternative.",
            ],
          },
        ],
        callout: {
          title: "Safety First",
          text: "Remember, proper food handling is just as important as nutritional value.",
          tone: "caution",
        },
      },
      {
        id: "how-long-stay-fresh",
        number: "10",
        heading: "How Long Do Microgreens Stay Fresh?",
        paragraphs: [
          "Microgreens are delicate, fresh produce. Unlike some vegetables, they have a relatively short shelf life after harvesting.",
        ],
        image: {
          src: "/images/education/microgreens/refrigerated-storage.jpg",
          alt: "Fresh microgreens stored in clear food-safe containers inside a refrigerator",
          caption:
            "Proper refrigeration in clean, dry food-safe containers helps preserve freshness.",
          width: 638,
          height: 480,
        },
        listIntro: "For the best quality, here are some simple storage tips:",
        bullets: [
          "Keep microgreens refrigerated at approximately 4°C or below.",
          "Store them in a clean, food-safe container.",
          "Avoid excess moisture inside the packaging.",
          "Handle them gently to prevent damage.",
          "Check their appearance, smell, and texture before consumption.",
        ],
        afterImageParagraphs: [
          "Under good handling and refrigeration conditions, many microgreens can maintain their quality for around 5–7 days, although this varies depending on the variety and harvesting conditions.",
          "If you notice an unusual smell, sliminess, or signs of deterioration, discard them rather than consuming them.",
        ],
      },
      {
        id: "small-plant-difference",
        number: "11",
        heading: "A Small Plant Can Make a Difference",
        paragraphs: [
          "Microgreens may be small, but they open up many possibilities. They bring different flavours, colours, textures, and nutrients to our meals.",
        ],
        image: {
          src: "/images/education/microgreens/sunflower-microgreens-harvest.jpg",
          alt: "Freshly harvested sunflower microgreens on a clean white plate",
          caption:
            "Growing fresh food doesn't require a large garden — a single tray can start a new habit.",
          width: 2048,
          height: 1536,
        },
        afterImageParagraphs: [
          "More importantly, they remind us that growing fresh food doesn't always require a large garden or a lot of space.",
          "Whether you are a restaurant owner looking for something new, a parent introducing children to gardening, or simply someone interested in healthier eating, microgreens are worth exploring.",
          "At VERDANTINO, our purpose is to make growing and understanding food easier for everyone. We want to help people discover the value of growing their own food, understand what they eat, and build a closer connection with nature.",
        ],
      },
    ],
    references: [
      {
        id: 1,
        title:
          "Assessment of Vitamin and Carotenoid Concentrations of Emerging Food Products: Edible Microgreens (Xiao et al., 2012)",
        source: "PubMed / Journal of Agricultural and Food Chemistry",
        url: "https://pubmed.ncbi.nlm.nih.gov/22812633/",
      },
      {
        id: 2,
        title: "USDA Research: Specialty Greens Pack a Nutritional Punch",
        source: "USDA Agricultural Research Service",
        url: "https://www.ars.usda.gov/news-events/news/research-news/2014/specialty-greens-pack-a-nutritional-punch/",
      },
      {
        id: 3,
        title: "Food Safety Guidance for Sprouts and Microgreens",
        source: "Government of Québec — Food Handling Precautions",
        url: "https://www.quebec.ca/en/health/nutrition/food-safety-risk-prevention/food-safety/preparing-cooking-food-safely/food-handling-precautions/sprouts-microgreens",
      },
      {
        id: 4,
        title: "Microgreen — Overview and Botanical Context",
        source: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/Microgreen",
      },
    ],
    closingMessage: "Start small. Grow something. Eat fresh. Live better.",
    closingSubtext:
      "Let's make growing our own food a part of everyday life in Sri Lanka.",
  },
];

export const videos: VideoEntry[] = [
  {
    id: "video-7-main-parts-of-a-plant",
    contentType: "video",
    slug: "the-7-main-parts-of-a-plant",
    title: "The 7 Main Parts of a Plant",
    description:
      "Explore the seven essential parts of a plant and how each structure supports growth, nutrition, and reproduction.",
    categoryId: "plant-science",
    categoryName: "Plant Science",
    youtubeUrl: "https://youtu.be/60dcU7-des8?si=-HJ30neF6LyizO6f",
    publishedAt: "2026-12-26",
    publishedDateFormatted: "December 26, 2026",
    published: true,
  },
  {
    id: "video-why-body-needs-vitamin-k",
    contentType: "video",
    slug: "why-does-your-body-need-vitamin-k",
    title: "Why Does Your Body Need Vitamin K?",
    description:
      "Learn how vitamin K supports normal blood clotting, bone health, and which leafy greens provide it naturally.",
    categoryId: "nutrition-healthy-food",
    categoryName: "Nutrition & Healthy Food",
    youtubeUrl: "https://youtu.be/oSwDm9RXqZQ?si=xaFp6F7bzSs9nN11",
    publishedAt: "2026-12-26",
    publishedDateFormatted: "December 26, 2026",
    published: true,
  },
  {
    id: "video-10-vegetables-sri-lanka",
    contentType: "video",
    slug: "10-vegetables-you-can-grow-at-home-in-sri-lanka",
    title: "10 Vegetables You Can Grow at Home in Sri Lanka",
    description:
      "Practical vegetable options suited to Sri Lankan home gardens, balconies, and small growing spaces.",
    categoryId: "home-gardening",
    categoryName: "Home Gardening",
    youtubeUrl: "https://youtube.com/shorts/ao92xFfwx6w?si=09ZXpCyt4Ilc2m8N",
    isShort: true,
    publishedAt: "2026-12-26",
    publishedDateFormatted: "December 26, 2026",
    published: true,
  },
  {
    id: "video-10-high-protein-vegetarian-foods",
    contentType: "video",
    slug: "10-high-protein-vegetarian-foods-in-sri-lanka",
    title: "10 High-Protein Vegetarian Foods in Sri Lanka",
    description:
      "Discover accessible plant-based protein sources available in Sri Lanka for balanced everyday meals.",
    categoryId: "nutrition-healthy-food",
    categoryName: "Nutrition & Healthy Food",
    youtubeUrl: "https://youtube.com/shorts/YYncYWtySBY?si=vbPKUbE6STvPwBIw",
    isShort: true,
    publishedAt: "2026-12-26",
    publishedDateFormatted: "December 26, 2026",
    published: true,
  },
];

export function getAllArticles(): Article[] {
  return articles.filter((article) => article.published);
}

export function getFeaturedArticle(): Article {
  return getAllArticles()[0];
}

export function getArticleBySlug(slug: string): Article | undefined {
  return getAllArticles().find((article) => article.slug === slug);
}

export function getPublishedVideos(): VideoEntry[] {
  return videos.filter(
    (video) => video.published && parseYouTubeUrl(video.youtubeUrl) !== null
  );
}

export function getVideoBySlug(slug: string): VideoEntry | undefined {
  return getPublishedVideos().find((video) => video.slug === slug);
}

export function getAllKnowledgeItems(): KnowledgeItem[] {
  return [...getAllArticles(), ...getPublishedVideos()].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt)
  );
}

export function getRelatedKnowledgeItems(
  currentId: string,
  categoryId: EducationCategoryId,
  limit = 3
): KnowledgeItem[] {
  const all = getAllKnowledgeItems().filter((item) => item.id !== currentId);
  const sameCategory = all.filter((item) => item.categoryId === categoryId);
  const others = all.filter((item) => item.categoryId !== categoryId);
  return [...sameCategory, ...others].slice(0, limit);
}

export function getArticlesByCategory(
  categoryId: EducationCategoryId | "all"
): Article[] {
  const published = getAllArticles();
  if (categoryId === "all") return published;
  return published.filter((article) => article.categoryId === categoryId);
}

export function getAdjacentArticles(slug: string): {
  previous: Article | null;
  next: Article | null;
} {
  const published = getAllArticles();
  const idx = published.findIndex((article) => article.slug === slug);
  if (idx === -1) return { previous: null, next: null };
  return {
    previous: idx > 0 ? published[idx - 1] : null,
    next: idx < published.length - 1 ? published[idx + 1] : null,
  };
}
