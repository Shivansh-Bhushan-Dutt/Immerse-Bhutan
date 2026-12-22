export const IMG = {
  // Pema Gyamtsho / Unsplash: https://unsplash.com/photos/ABPgLCrFECs
  buddha: "/images/buddha-dordenma.jpg",
  hero: "https://images.unsplash.com/photo-1637552588842-6eb9ddef76e9?auto=format&fit=crop&w=2200&q=88",
  river:
    "https://images.unsplash.com/photo-1637826134825-e54e98a9bce7?auto=format&fit=crop&w=2200&q=88",
  story:
    "https://images.unsplash.com/photo-1769967359432-71ae8e3beaae?auto=format&fit=crop&w=1800&q=88",
  festival:
    "https://images.unsplash.com/photo-1585904194096-15ef66ccd234?auto=format&fit=crop&w=2200&q=88",
  paro: "https://images.unsplash.com/photo-1638246439638-b37095b34879?auto=format&fit=crop&w=1000&q=86",
  thimphu:
    "https://images.unsplash.com/photo-1665730808817-c8711d695278?auto=format&fit=crop&w=1000&q=86",
  punakha:
    "https://images.unsplash.com/photo-1769726382906-d0b7726f52c6?auto=format&fit=crop&w=1000&q=86",
  bumthang:
    "https://images.unsplash.com/photo-1584003734930-b12779f66351?auto=format&fit=crop&w=1000&q=86",
  tiger:
    "https://images.unsplash.com/photo-1753541042487-b3652f1a3f64?auto=format&fit=crop&w=1400&q=88",
  village:
    "https://images.unsplash.com/photo-1638245771029-9bdb1e3e7a01?auto=format&fit=crop&w=1400&q=88",
  people:
    "https://images.unsplash.com/photo-1689794230070-a63fbcab9f96?auto=format&fit=crop&w=1400&q=88",
  concert: "/images/journal/concert.jpg",
  gangtey: "/images/regions/phobjikha-valley.webp",
  dzong: "/images/regions/paro-dzong.webp",
  jakar: "/images/regions/jakar-dzong.webp", 
  valley: "/images/regions/paro-valley.webp", 
};

export const destinations = [
  ["Paro", IMG.paro],
  ["Thimphu", IMG.thimphu],
  ["Punakha", IMG.punakha],
  ["Gangtey", IMG.gangtey],
  ["Bumthang", IMG.bumthang],
];
export const journeys = [
  {
    title: "Whispers of the Himalayas: A Luxury Passage Through Bhutan",
    meta: "10 days · Paro, Thimphu & Punakha",
    text: "An unhurried introduction to ancient valleys, generous tables and living tradition.",
    image: IMG.dzong,
  },
  {
    title: "Bhutan: In the Land of the Thunder Dragon",
    meta: "8 days · central Bhutan",
    text: "Follow quiet roads through forest passes and deeply rooted communities.",
    image: IMG.jakar,
  },
  {
    title: "Bhutan: Of Sacred Paths & Timeless Traditions",
    meta: "6 days · Slow, Deeper & Authentic",
    text: "Longer stays, gentle walks and meaningful encounters, shaped around your rhythm.",
    image: IMG.valley,
  },
];

export type JournalArticle = {
  id: string;
  cat: string;
  title: string;
  slug: string;
  aliases?: string[];
  date: string;
  dateTime: string;
  image: string;
  imageAlt: string;
  excerpt: string;
};

// Keep IDs and slugs stable when editing a title. Story bodies are keyed by ID in journal-story-content.tsx.
export const articles: JournalArticle[] = [
  {
    id: "bhutan-happiness",
    cat: "Travel Stories",
    title: "BHUTAN: THE COUNTRY THAT CHOSE HAPPINESS OVER GDP",
    slug: "bhutan-the-country-that-chose-happiness-over-gdp",
    aliases: ["the-road-east-notes-from-bhutan-s-quiet-valleys"],
    date: "18 March 2025",
    dateTime: "2025-03-18",
    image: IMG.concert,
    imageAlt: "Ed Sheeran performed at Changlimithang Stadium in Thimphu, Bhutan",
    excerpt: "What happens when a country asks economic growth to serve a better life? Explore Bhutan’s approach to happiness, culture and the natural world…",
  },
  {
    id: "bhutan-language-of-faith",
    cat: "Travel Stories",
    title: "THE PHALLUS ON THE WALL: UNDERSTANDING BHUTAN'S UNUSUAL LANGUAGE OF FAITH",
    slug: "the-phallus-on-the-wall-understanding-bhutan-s-unusual-language-of-faith",
    date: "18 March 2025",
    dateTime: "2025-03-18",
    image: "/images/journal/bhutan-protective-wall-paintings.jpg",
    imageAlt: "Protective phallus paintings on a traditional house near Chimi Lhakhang in Bhutan",
    excerpt: "Look beyond the surprise of Bhutan’s painted walls to discover stories of protection, Drukpa Kunley and the living traditions around Chimi Lhakhang…",
  },
  {
    id: "best-time-to-visit",
    cat: "Good Questions",
    title: "When is the best time to visit Bhutan?",
    slug: "when-is-the-best-time-to-visit-bhutan",
    date: "06 February 2025",
    dateTime: "2025-02-06",
    image: IMG.valley,
    imageAlt: "A river winding between mountain slopes in Bhutan",
    excerpt: "Spring blossoms, clear autumn skies or quieter winter days—discover the season that suits the Bhutan you want to experience…",
  },
  {
    id: "bhutan-weavers",
    cat: "HyperLocal",
    title: "Patterns of place: meeting Bhutan’s weavers",
    slug: "patterns-of-place-meeting-bhutan-s-weavers",
    date: "24 January 2025",
    dateTime: "2025-01-24",
    image: IMG.people,
    imageAlt: "A gathering at an archery ground in Bhutan",
    excerpt: "Look closer at the colours, patterns and patient craftsmanship that carry Bhutan’s weaving traditions from one generation to the next…",
  },
];

export const routeInfo: Record<string, { title: string; eyebrow: string; intro: string; image: string }> =
  {
    "/about/": {
      title: "Journeys shaped by people",
      eyebrow: "About Immerse Bhutan",  
      intro:
        "We believe the finest way to know Bhutan is through those who call it home—and through the time and attention that meaningful travel deserves.",
      image: IMG.people,
    },
    "/explore-bhutan/": {
      title: "Explore Bhutan",
      eyebrow: "Explore Bhutan",
      intro:
        "Each valley has its own rhythm, stories and relationship with the land. Begin your journey through five distinct places.",
      image: IMG.hero,
    },
    "/experiences/": {
      title: "Experiences",
      eyebrow: "Authentic experiences",
      intro:
        "Meet makers, walk ancient trails, share local tables and experience traditions as part of everyday life.",
      image: IMG.festival,
    },
    "/journeys/": {
      title: "Journeys through the kingdom",
      eyebrow: "Travel your way",
      intro:
        "Thoughtful starting points, each one refined around your curiosity, pace and idea of a remarkable journey.",
      image: IMG.tiger,
    },
    "/travel-journal/": {
      title: "Stories from Bhutan",
      eyebrow: "The travel journal",
      intro: "Field notes, practical answers and local voices from across the kingdom.",
      image: IMG.village,
    },
    "/sustainability/": {
      title: "Travel thoughtfully",
      eyebrow: "Our philosophy",
      intro: "Travel is a privilege. We seek a gentler, more reciprocal way to experience Bhutan.",
      image: IMG.valley,
    },
    "/trade-partners/": {
      title: "Your Bhutan DMC partner",
      eyebrow: "Trade partners",
      intro:
        "Local knowledge, responsive operations and imaginative journey design for specialist travel partners.",
      image: IMG.paro,
    },
    "/contact/": {
      title: "Contact Us",
      eyebrow: "Contact us",
      intro:
        "Tell us what draws you to Bhutan. We will listen, ask good questions and begin shaping your journey.",
      image: "/images/regions/punakha-dzong.webp",
    },
  };

export const experienceNames = [
  "The Art of Winning an Argument",
  "Around a Bhutanese Hearth",
  "Prayers Carried by the Wind",
  "The Art of Sacred Making",
  "Threads of Bhutanese Heritage",
];


export function slugify(value: string) {
  return value.normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function journalHref(article: JournalArticle) {
  return `/travel-journal/${slugify(article.cat)}/${article.slug}/`;
}

export function journalPaths(article: JournalArticle) {
  return [journalHref(article), ...(article.aliases || []).map((slug) => `/travel-journal/${slugify(article.cat)}/${slug}/`)];
}

export function getJournalArticle(path: string) {
  return articles.find((article) => journalPaths(article).includes(path));
}
