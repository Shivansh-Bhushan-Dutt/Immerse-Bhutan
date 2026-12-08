import { IMG, experienceNames, slugify } from "./site";

const photos = {
  market: "/images/experiences/market.jpg",
  weaving: "/images/experiences/weaving.jpg",
  kitchen: "/images/experiences/kitchen.jpg",
  painting: "/images/experiences/painting.jpg",
  dochula: "/images/experiences/dochula.jpg",
  Exp1: "/images/experiences/Exp1.jpg",
  Exp3: "/images/experiences/Exp3.jpg",
  Exp11: "/images/experiences/Exp1(1).jpg",
  Exp12: "/images/experiences/Exp1(2).jpg",
  Exp13: "/images/experiences/Exp1(3).jpg",
  Exp14: "/images/experiences/Exp1(4).jpg",
  Exp15: "/images/experiences/Exp1(5).JPG",
  Exp16: "/images/experiences/Exp1(6).JPG",
  Exp21: "/images/experiences/Exp2(1).jpg",
  Exp22: "/images/experiences/Exp2(2).jpeg",
  Exp23: "/images/experiences/Exp2(3).jpg",
  Exp24: "/images/experiences/Exp2(4).jpg",
  Exp31: "/images/experiences/Exp3(1).jpg",
  Exp32: "/images/experiences/Exp3(2).jpg",
  Exp33: "/images/experiences/Exp3(3).jpg",
  Exp34: "/images/experiences/Exp3(4).jpg",
  Exp35: "/images/experiences/Exp3(5).JPG",
  Exp36: "/images/experiences/Exp3(6).jpg",
  Exp41: "/images/experiences/Exp4(1).jpg",
  Exp42: "/images/experiences/Exp4(2).jpg",
  Exp43: "/images/experiences/Exp4(3).jpg",
  Exp44: "/images/experiences/Exp4(4).jpg",
  Exp45: "/images/experiences/Exp4(5).jpg",
  Exp51: "/images/experiences/Exp5(1).jpg",
  Exp52: "/images/experiences/Exp5(2).jpg",
  Exp53: "/images/experiences/Exp5(3).jpg",
  Exp54: "/images/experiences/Exp5(4).jpg",
  Exp55: "/images/experiences/Exp5(5).jpg",
};

type Point = { title: string; text: string };
type ExperienceContent = {
  image: string;
  imageAlt: string;
  lead: string;
  story: [string, string];
  duration: string;
  inspiration: string;
  time: string;
  season: string;
  highlights: Point[];
  bestFor: Point[];
  impact: string;
  quote: string;
  gallery: { src: string; alt: string }[];
};

const context = {
  village: { src: IMG.village, alt: "Traditional buildings in a Bhutanese valley" },
  landscape: { src: IMG.valley, alt: "Mountain landscape in Bhutan" },
  monastery: { src: IMG.thimphu, alt: "Bhutanese monastery and traditional architecture" },
  festival: { src: IMG.festival, alt: "Masked dancers at a Bhutanese festival" },
  archery: { src: IMG.people, alt: "An archery gathering in Bhutan" },
  weaving: { src: photos.weaving, alt: "A Bhutanese weaver working at a loom" },
  kitchen: { src: photos.kitchen, alt: "A dish of Bhutanese chillies and cheese" },
  market: { src: photos.market, alt: "Chillies displayed at a market in Bhutan" },
  painting: { src: photos.painting, alt: "A religious painting at the School of Traditional Arts in Thimphu" },
  dochula: { src: photos.dochula, alt: "White chortens at Dochula Pass" },
  paro: { src: IMG.paro, alt: "Tiger’s Nest monastery against the cliffs of Paro" },
  Exp1: { src: photos.Exp1, alt: "Monks on Street" },
  Exp11: { src: photos.Exp11, alt: "Monks teaching" },
  Exp12: { src: photos.Exp12, alt: "Young Monks at Monastery Entrance" },
  Exp13: { src: photos.Exp13, alt: "Monks Walking Near Temple" },
  Exp14: { src: photos.Exp14, alt: "Monks dancing" },
  Exp15: { src: photos.Exp15, alt: "Monks in Temple Courtyard" },
  Exp16: { src: photos.Exp16, alt: "Monks in a Gallery" },
  Exp21: { src: photos.Exp21, alt: "Bhutanese Cuisine" },
  Exp22: { src: photos.Exp22, alt: "Traditional Farmhouse" },
  Exp23: { src: photos.Exp23, alt: "Mask Dance" },
  Exp24: { src: photos.Exp24, alt: "Gangtey Valley" },
  Exp3: { src: photos.Exp3, alt: "Flags" },
  Exp31: { src: photos.Exp31, alt: "Colourful Prayer Flags" },
  Exp32: { src: photos.Exp32, alt: "Bridge Flags" },
  Exp33: { src: photos.Exp33, alt: "Waterfall" },
  Exp34: { src: photos.Exp34, alt: "Manidhar Flags" },
  Exp35: { src: photos.Exp35, alt: "Scenic Flags" },
  Exp36: { src: photos.Exp36, alt: "Valley view" },
  Exp41: { src: photos.Exp41, alt: "Carved stone" },
  Exp42: { src: photos.Exp42, alt: "Art School" },
  Exp43: { src: photos.Exp43, alt: "Gomkora" },
  Exp44: { src: photos.Exp44, alt: "Thangkha" },
  Exp45: { src: photos.Exp45, alt: "Buddhist monks creating art" },
  Exp51: { src: photos.Exp51, alt: "Textiles" },
  Exp52: { src: photos.Exp52, alt: "Weaver" },
  Exp53: { src: photos.Exp53, alt: "Textiles" },
  Exp54: { src: photos.Exp54, alt: "Traditional Weaving" },
  Exp55: { src: photos.Exp55, alt: "Weekend Market & Thimphu" },
};

const content: ExperienceContent[] = [
  {
    image: photos.Exp1, imageAlt: context.Exp1.alt,
    lead: "Bhutanese monasteries are not only places of prayer and contemplation; they are also centres of rigorous intellectual inquiry. Here, Buddhist philosophy is explored through a centuries-old tradition of formal debate, where monks challenge one another's understanding through logic, rapid questioning and spirited exchanges.",
    story: [
      "A sharp clap of the hands punctuates each challenge, accompanied by expressive gestures and carefully constructed arguments. What might initially appear theatrical is, in fact, a highly disciplined practice that forms an important part of advanced Buddhist education, including within Bhutan's Drukpa Kagyu tradition.",
      "Visit a Bhutanese monastery and witness this fascinating intellectual tradition unfold. Accompanied by a monk who helps interpret the exchange, sit close to the debate and understand who is challenging whom, the questions being raised and why one response is considered stronger than another. As the discussion gathers pace, discover how logic, knowledge and the ability to question one's own understanding are central to Buddhist scholarship. What might otherwise seem like an animated exchange between monks becomes an absorbing encounter with the intellectual life of a Bhutanese monastery.",
    ],
    duration: "1–2 hours", inspiration: "Buddhist Philosophy, Monastic Traditions & Living Heritage", time: "Late Afternoon", season: "All Year, subject to monastery schedule",
    highlights: [
      { title: "The Art of Buddhist Debate", text: "Witness monks engage in an animated exchange of philosophical questions, arguments and counterarguments." },
      { title: "The Clap That Challenges", text: "Understand the significance of the distinctive hand clap and expressive gestures used to punctuate questions and challenge a fellow monk's reasoning." },
      { title: "Beyond What Meets the Eye", text: "With a monk alongside you, follow the arguments, understand the questions being raised and discover the intellectual thinking behind each exchange." },
      { title: "A Tradition of Scholarship", text: "Learn how philosophical debate forms an important part of advanced Buddhist monastic education and the pursuit of deeper understanding." },
      { title: "Inside Monastic Life", text: "Experience a lesser-seen dimension of Bhutanese monasteries, where intellectual inquiry is as important as prayer and contemplation." },
    ],
    bestFor: [{ title: "Culturally Curious Travellers", text: "Those who enjoy going beyond conventional sightseeing to understand the ideas, beliefs and traditions that shape a destination." }, { title: "Philosophy & Spirituality Enthusiasts", text: "Travellers interested in Buddhist thought, philosophical inquiry and the intellectual traditions of Himalayan monasteries." }, { title: "Special Interest Travellers", text: "An enriching experience for individuals, couples and small groups seeking meaningful encounters with Bhutan's living heritage." }],
    impact: "This experience offers an opportunity to appreciate Bhutan's living monastic traditions and the role of monasteries in preserving Buddhist philosophy and scholarship. By engaging with monks and understanding their intellectual practices, travellers gain a deeper appreciation of the knowledge systems, discipline and cultural traditions that continue to shape Bhutanese society.",
    quote: "In Bhutan's monasteries, the art of debate is not about proving another wrong, but about questioning one's own understanding in the pursuit of wisdom.",
    gallery: [context.Exp15, context.Exp12, context.Exp13, context.Exp11, context.Exp14, context.Exp16],
  },
  {
    image: IMG.bumthang, imageAlt: "Traditional architecture in the Bumthang valley",
    lead: "In Bhutan's rural villages, traditional farmhouses offer an intimate window into the country's living heritage. Built from stone, timber and clay, these homes reflect generations of architectural knowledge, family traditions and a way of life closely connected to the land. It is within these homes that some of Bhutan's most enduring customs are preserved.",
    story: [
      "Step inside a traditional Bhutanese farmhouse, where a local family welcomes you into their home. Learn the art of preparing suja, Bhutan's traditional salted butter tea, using a wooden churner. As you share tea and local refreshments, discover how food, hospitality and family traditions shape everyday life in rural Bhutan.",
      "Spend time in the farmhouse courtyard trying your hand at traditional archery and khuru, a Bhutanese dart game enjoyed during village gatherings and celebrations. Through conversations with your hosts and participation in these everyday customs, discover a more personal side of Bhutan, experienced through the warmth of its people and the simplicity of village life.",
    ],
    duration: "2–3 Hours", inspiration: "Rural Life, Cultural Heritage, Local Communities & Living Traditions", time: "Late Morning or Afternoon", season: "Throughout the year",
    highlights: [{ title: "Inside a Traditional Bhutanese Home", text: "Explore the distinctive architecture of a rural farmhouse and discover how its spaces reflect Bhutanese family life and cultural traditions." }, { title: "The Ritual of Butter Tea", text: "Learn to prepare suja using a traditional wooden churner and understand its significance in Bhutanese hospitality." }, { title: "Conversations Around the Hearth", text: "Share tea and local refreshments with your hosts while learning about their daily lives, family customs and village traditions." }, { title: "The Games Bhutan Plays", text: "Try your hand at traditional archery and khuru, discovering the social and cultural significance of these popular pastimes." }, { title: "A Taste of Village Life", text: "Extend your visit with an optional traditional meal, discovering the flavours and culinary customs of a Bhutanese household." }],
    bestFor: [{ title: "Culturally Curious Travellers", text: "Those interested in understanding Bhutan through its people, everyday customs and living traditions." }, { title: "Families, Couples & Small Groups", text: "Travellers seeking an intimate, participatory cultural experience in a relaxed setting." }, { title: "Slow Travel Enthusiasts", text: "Those who appreciate unhurried encounters, meaningful conversations and a deeper connection with local communities." }],
    impact: "This experience encourages travellers to engage directly with rural Bhutanese families and appreciate the traditions that continue to shape village life. By creating opportunities for local households to share their knowledge, hospitality and cultural practices, it supports community-based tourism and offers an additional source of livelihood. It also recognises the role of rural communities in preserving Bhutan's architectural, culinary and cultural heritage.",
    quote: "Some of Bhutan's most meaningful stories are found not within its grand monasteries or magnificent dzongs, but around the hearth of a village home, where traditions are passed down through everyday rituals, shared meals and conversations.",
    gallery: [context.Exp21, context.archery, context.village, context.Exp23, context.Exp22, context.Exp24],
  },
  {
    image: photos.Exp3, imageAlt: context.Exp3.alt,
    lead: "Across Bhutan's mountain passes, colourful prayer flags flutter against the Himalayan landscape, carrying prayers of compassion, peace and goodwill. Deeply rooted in Buddhist traditions, the five colours represent the elements of sky, air, fire, water and earth. As the wind passes through the sacred inscriptions, it is believed to carry their blessings across the surrounding land and to all sentient beings.",
    story: [
      "Journey to one of Bhutan's high mountain passes, where your local guide introduces you to the spiritual significance of prayer flags and the traditions surrounding their hoisting. Learn how these flags are raised to express gratitude, commemorate loved ones, mark significant moments in life or offer prayers for the wellbeing of others.",
      "Participate in the ritual by raising your own prayer flags amidst the quiet grandeur of the Himalayas. Accompanied by simple prayers, take a moment for personal reflection as the flags unfurl in the mountain breeze. Against a landscape where spirituality and nature are closely intertwined, this intimate experience offers a deeper understanding of Bhutanese beliefs and humanity's connection with the natural world.",
    ],
    duration: "1–2 Hours", inspiration: "Buddhist Spirituality, Sacred Rituals & Living Heritage", time: "Morning", season: "All Year, subject to weather and accessibility",
    highlights: [{ title: "The Language of Five Colours", text: "Discover the symbolism behind the five colours of Bhutanese prayer flags and their connection to the natural elements." }, { title: "A Sacred Himalayan Setting", text: "Experience a traditional spiritual ritual amidst Bhutan's mountain passes and expansive Himalayan landscapes." }, { title: "Raising Your Own Prayers", text: "Participate in the hoisting of prayer flags, dedicating the moment to a loved one, a personal milestone or the wellbeing of others." },{ title: "Blessings in the Breeze", text: "Understand the Buddhist belief that the wind carries sacred prayers and blessings across the land." },{ title: "A Moment of Personal Reflection", text: "Embrace an unhurried moment of stillness, surrounded by nature and the gentle movement of prayer flags." }],
    bestFor: [{ title: "Spiritually Curious Travellers", text: "Those interested in understanding Buddhist beliefs, sacred symbolism and the spiritual traditions of Bhutan." }, { title: "Nature & Culture Enthusiasts", text: "Travellers seeking experiences that bring together Himalayan landscapes and meaningful cultural encounters." },{ title: "Meaningful Journey Seekers", text: "Individuals, couples and small groups wishing to commemorate a personal milestone or experience a moment of quiet reflection." }],
    impact: "This experience encourages a respectful appreciation of Bhutan's living Buddhist traditions and the cultural significance of its sacred landscapes. Through locally guided interpretation and mindful participation, travellers gain a deeper understanding of the beliefs that shape Bhutanese society. The experience also creates opportunities for local guides to share their cultural knowledge, encouraging responsible engagement with Bhutan's spiritual heritage.",
    quote: "In Bhutan, prayers are not always spoken. Sometimes, they are entrusted to the wind, carried across mountains and valleys, with the hope of bringing peace to all living beings.",
    gallery: [ context.Exp36, context.Exp31, context.Exp33, context.Exp34, context.Exp32, context.Exp35,],
  },
  {
    image: photos.painting, imageAlt: context.painting.alt,
    lead: "In Bhutan, art is more than a form of creative expression; it is an act of devotion. Thangka painting, a traditional Buddhist art form, brings together spirituality, symbolism and meticulous craftsmanship. Every colour, gesture and intricate detail carries meaning, reflecting centuries of Buddhist teachings.",
    story: [
      "Step inside a traditional art studio in Thimphu and spend time with a master Thangka painter. Discover how natural pigments derived from minerals and plants are used to create sacred imagery, and understand the symbolism behind Buddhist deities and auspicious motifs.", 
      "Under the guidance of the artist, try your hand at painting a sacred motif. As you work through its delicate details, discover how patience, precision and mindfulness come together in a tradition that continues to shape Bhutan's artistic and spiritual identity."],
    duration: "1–2 Hours", inspiration: "Sacred Art, Buddhist Symbolism & Traditional Craftsmanship", time: "Morning or Afternoon", season: "All Year",
    highlights: [{ title: "In the Company of a Master", text: "Meet a traditional Thangka painter and discover the philosophy behind this sacred art form." }, { title: "Colours from Nature", text: "Learn about the natural mineral and plant-based pigments used in traditional paintings." }, { title: "The Language of Symbols", text: "Explore the significance of Buddhist deities and the Eight Auspicious Symbols." },{ title: "An Artistic Encounter", text: "Paint a traditional motif under the guidance of an experienced artist." },{ title: "Art as Meditation", text: "Discover the patience, concentration and discipline involved in sacred painting." }],
    bestFor: [{ title: "Art & Culture Enthusiasts", text: "Travellers interested in traditional craftsmanship and artistic heritage." }, { title: "Spiritually Curious Travellers", text: "Those seeking a deeper understanding of Buddhist symbolism." },{ title: "Creative & Mindful Travellers", text: "Individuals who enjoy hands-on learning and unhurried cultural encounters." }],
    impact: "Engaging directly with traditional artists supports local livelihoods and recognises the importance of preserving Bhutan's sacred artistic traditions. It encourages appreciation for the knowledge and craftsmanship passed down through generations.",
    quote: "Every brushstroke carries a meaning, every colour tells a story, and every painting becomes an expression of devotion.",
    gallery: [context.painting, context.Exp42, context.Exp41, context.Exp43, context.Exp44, context.Exp45],
  },
  {
    image: photos.weaving, imageAlt: context.weaving.alt,
    lead: "In Bhutan, weaving is a living tradition that reflects the country's cultural identity. From the intricate patterns of the kira to the distinctive designs of the gho, Bhutanese textiles tell stories of regional identity, artistic skill and generations of craftsmanship.",
    story: [
      "Visit a traditional weaving family and spend time alongside local artisans at their looms. Discover the techniques behind intricate textile patterns, understand their regional origins and learn about the remarkable patience involved in creating a single piece of handwoven fabric.", 
      "Over a cup of traditional tea, engage in conversations with your hosts and discover how weaving remains woven into the rhythm of everyday Bhutanese life, sustaining both cultural traditions and local livelihoods."],
    duration: "1–2 Hours", inspiration: "Textile Heritage, Traditional Craftsmanship & Rural Life", time: "Morning or Afternoon", season: "All Year",
    highlights: [{ title: "Meet the Weavers", text: "Spend time with a local weaving family and discover their artistic traditions." }, { title: "The Language of Patterns", text: "Understand the regional significance of traditional Bhutanese textile designs." }, { title: "At the Traditional Loom", text: "Observe the precision, patience and techniques behind handwoven textiles." },{ title: "Stories Behind the Fabric", text: "Discover the relationship between textiles, national dress and Bhutanese cultural identity." },{ title: "Tea with the Artisans", text: "Share an unhurried conversation with your hosts and gain insight into their everyday lives." }],
    bestFor: [{ title: "Art & Textile Enthusiasts", text: "Travellers interested in traditional fabrics, design and craftsmanship." }, { title: "Culturally Curious Travellers", text: "Those seeking authentic encounters with local communities." },{ title: "Slow Travel Enthusiasts", text: "Travellers who appreciate personal interactions and living cultural traditions." }],
    impact: "Engaging directly with weaving families supports local livelihoods and encourages the preservation of traditional textile craftsmanship. The experience recognises the contribution of local artisans in keeping Bhutan's cultural heritage alive across generations.",
    quote: "Every thread holds a story, every pattern carries an identity, and every woven fabric preserves a piece of Bhutan's heritage.",
    gallery: [context.weaving, context.Exp51, context.Exp52, context.Exp53, context.Exp54, context.Exp55],
  },
];

export const experiences = content.map((item, index) => ({
  ...item,
  title: experienceNames[index],
  href: `/experiences/${slugify(experienceNames[index])}/`,
}));

export function getExperience(path: string) {
  return experiences.find((experience) => experience.href === path);
}
