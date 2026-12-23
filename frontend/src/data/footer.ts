export const footerNavigation = [
  ["About", "/about/"],
  ["Destinations", "/explore-bhutan/"],
  // ["Travel Ideas", "/travel-ideas/"],
  ["Experiences", "/experiences/"],
  ["Travel Journal", "/travel-journal/"],
  ["Sustainable Travel", "/sustainability/"],
  ["Guests Speak", "/guests-speak/"],
  ["Career", "/career/"],
  ["Contact", "/contact/"],
  ["Trade Partners", "/trade-partners/"],
] as const;

// The supplied images include transparent margins. These bounds let the footer
// display the artwork at its intended size without altering the original files.
export const footerLogos = [
  // { src: "/IATO.webp", alt: "Indian Association of Tour Operators", width: 50, sourceWidth: 1600, sourceHeight: 1600, crop: { left: 473, top: 431, width: 654, height: 714 } },
  { src: "/happiness.png", alt: "Bhutan — Happiness is a place", width: 120, sourceWidth: 1600, sourceHeight: 1600, crop: { left: 100, top: 330, width: 1400, height: 930 } },
  { src: "/toftigers.webp", alt: "TOFTigers — Sustaining the Wild", width: 120, sourceWidth: 1600, sourceHeight: 1600, crop: { left: 62, top: 500, width: 1475, height: 500 } },
  { src: "/glassgow-declaration.webp", alt: "Glasgow Declaration — Climate Action in Tourism", width: 90, sourceWidth: 1600, sourceHeight: 1600, crop: { left: 259, top: 437, width: 1082, height: 726 } },
  // { src: "/incredible-India-scaled.webp", alt: "Incredible India", width: 120, sourceWidth: 1600, sourceHeight: 338, crop: { left: 2, top: 28, width: 1575, height: 298 } },
];
