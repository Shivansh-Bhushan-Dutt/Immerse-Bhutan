import { journeys, slugify } from "./site";

export type JourneyDay = {
  start: number;
  end: number;
  location: string;
  title: string;
  paragraphs: string[];
  recommendation?: string;
};
type JourneyContent = {
  days: number;
  image: string;
  imageAlt: string;
  destinations: string[];
  bestTime: string;
  themes: string;
  perfectFor: string;
  lead: string;
  introduction: string;
  overview: string;
  highlights: { title: string; text: string }[];
  gallery: { src: string; alt: string }[];
  program: JourneyDay[];
};

const photos = {
  paro: { src: "/images/regions/paro-dzong.webp", alt: "Rinpung Dzong in the Paro valley" },
  valley: { src: "/images/regions/paro-valley.webp", alt: "Fields and mountains in the Paro valley" },
  thimphu: { src: "/images/regions/thimphu-dzong.webp", alt: "Tashichho Dzong in Thimphu" },
  buddha: { src: "/images/regions/buddha-dordenma.webp", alt: "Buddha Dordenma above Thimphu" },
  punakha: { src: "/images/regions/punakha-dzong.webp", alt: "Punakha Dzong beside the river" },
  bridge: { src: "/images/regions/punakha-bridge.webp", alt: "The suspension bridge in Punakha" },
  chorten: { src: "/images/regions/khamsum-chorten.webp", alt: "Khamsum Yulley Namgyal Chorten in Punakha" },
  weaving: { src: "/images/experiences/weaving.jpg", alt: "A Bhutanese artisan working at a traditional loom" },
  monks: { src: "/images/experiences/Exp1.jpg", alt: "Monks gathered outside a Bhutanese temple" },
  flags: { src: "/images/experiences/Exp3.jpg", alt: "Prayer flags in Bhutan" },
  kitchen: { src: "/images/experiences/kitchen.jpg", alt: "A Bhutanese dish of chillies and cheese" },
  jakar: { src: "/images/regions/jakar-dzong.webp", alt: "Jakar Dzong in Bumthang" },
  ura: { src: "/images/regions/ura-village.webp", alt: "Traditional houses in Ura village, Bumthang" },
  kurjey: { src: "/images/regions/kurjey-lhakhang.webp", alt: "Kurjey Lhakhang in Bumthang" },
};

const content: JourneyContent[] = [
  {
    days: 9, image: photos.paro.src, imageAlt: photos.paro.alt,
    destinations: ["Paro", "Thimphu", "Punakha"],
    bestTime: "March–May & September–November",
    themes: "Culture, sacred places & local life",
    perfectFor: "First-time visitors, curious couples and friends who want a thoughtful introduction to Bhutan.",
    lead: "From the working life of Thimphu to the riverside beauty of Punakha and the sacred paths of Paro, this nine-day journey brings Bhutan’s landscapes and living traditions into focus.",
    introduction: "Take time to understand what you see. Walk through a dzong with a local perspective, watch skilled hands at a loom and follow a path beyond the main road. The programme balances the kingdom’s celebrated places with quieter encounters and room to settle into each valley.",
    overview: "A first journey can be rich without feeling hurried. Begin with the people and creative life of the capital, move into the cultivated landscapes of Punakha, then return to Paro for temple visits and the walk towards Tiger’s Nest. Each valley adds a different perspective to the Bhutan you take home.",
    highlights: [
      { title: "The capital at work", text: "Explore Thimphu through sacred landmarks, traditional arts and the rhythm of everyday life." },
      { title: "Craft with context", text: "Look closely at textiles and skilled handwork, with time to ask how things are made." },
      { title: "Punakha’s riverside dzong", text: "Discover the building and landscape that give this valley its distinctive setting." },
      { title: "Paths through the valley", text: "Pair cultural visits with village walks and the approach to Khamsum Chorten." },
      { title: "Paro beyond the postcard", text: "Give its temples, town and farming landscape time alongside its famous cliffside monastery." },
      { title: "The Tiger’s Nest walk", text: "Approach the monastery on foot, with the day shaped around your pace and the conditions." },
    ],
    gallery: [photos.thimphu, photos.weaving, photos.punakha, photos.flags, photos.chorten, photos.monks, photos.valley, photos.paro],
    program: [
      { start: 1, end: 2, location: "Thimphu", title: "A first encounter with the kingdom", paragraphs: ["Arrive in Paro and continue to Thimphu, allowing time to rest after your journey. An introductory walk offers a first impression of the capital and a chance to settle into the day’s quieter rhythm.", "The following day brings together the city’s sacred and everyday spaces. Explore landmarks such as the Memorial Chorten and Tashichho Dzong, with local context to connect their architecture and religious life. Leave room for a market visit or time around the town, according to your interests."], recommendation: "Keep arrival day gentle. The programme can adapt to your flight time and how you feel after travelling." },
      { start: 3, end: 3, location: "Thimphu", title: "Creative hands and a wider view", paragraphs: ["Spend time with the capital’s craft traditions, looking more closely at textiles or painting. Rather than rushing through a display, follow the materials, patterns and patient work that give each object its character.", "Visit the setting of Buddha Dordenma for a different perspective on the valley, and discuss a short walk with your guide if you would like more time outdoors. The balance between arts, landmarks and walking follows your curiosity."], recommendation: "Tell us if weaving, sacred art or photography is a particular interest so we can give it more space." },
      { start: 4, end: 4, location: "Punakha", title: "Across the pass into a river valley", paragraphs: ["Leave Thimphu and travel towards Punakha via Dochula. Pause among the chortens and take in the mountain setting, with views dependent on the weather.", "Continue into the Punakha valley and settle into your accommodation. A gentle introduction to the surrounding village landscape makes a pleasing contrast to the capital, leaving time to appreciate the change of pace."], recommendation: "Treat the drive as part of the journey, with considered stops and time to rest rather than a crowded afternoon." },
      { start: 5, end: 6, location: "Punakha", title: "Fortress walls, fields and village paths", paragraphs: ["Explore Punakha Dzong and its riverside setting with your guide. Combine the visit with time around the river and, if suitable for you, a walk to the suspension bridge.", "On the next day, follow a route towards Khamsum Yulley Namgyal Chorten, taking the walk at a comfortable pace. A visit around Chimi Lhakhang or a prearranged household encounter can add another perspective on the valley’s relationship between farming, faith and daily life."], recommendation: "A shorter village walk can replace the chorten ascent. We will shape the outdoor time around your comfort." },
      { start: 7, end: 7, location: "Paro", title: "Back to the valley of first impressions", paragraphs: ["Return to Paro, pausing during the drive as the conditions allow. Explore the town and the setting of Rinpung Dzong, or give the afternoon to the National Museum and a quieter temple visit.", "This is a chance to connect the valley’s landmarks with the houses, fields and river around them. Your guide will help balance cultural visits with a little time to wander."], recommendation: "Leave the evening unhurried before the next day’s walk." },
      { start: 8, end: 8, location: "Paro", title: "The path towards Tiger’s Nest", paragraphs: ["Begin the walk towards Paro Taktsang with your guide. The climb unfolds through woodland and viewpoints, with breaks to appreciate the setting and hear the stories associated with the monastery.", "The route includes sustained uphill walking and steps. We plan the day around your fitness, acclimatisation and local conditions. If you prefer a gentler day, temple visits and valley walks offer a rewarding alternative."], recommendation: "Choose a pace that lets you enjoy the approach. This day is about the experience, rather than a walking target." },
      { start: 9, end: 9, location: "Paro", title: "Departure, with time to reflect", paragraphs: ["Transfer to Paro airport for your onward journey. Your departure arrangements follow the confirmed flight schedule, bringing together the practical details while leaving you with the memories of three very different valleys."] },
    ],
  },
  {
    days: 8, image: photos.jakar.src, imageAlt: photos.jakar.alt,
    destinations: ["Paro", "Thimphu", "Punakha", "Gangtey"],
    bestTime: "March to May and September to November",
    themes: "Culture, Spirituality, Nature & Living Heritage",
    perfectFor: "First-time visitors, culturally curious travellers, couples and individuals seeking meaningful cultural encounters.",
    lead: "From the sacred monasteries and living traditions of Thimphu to the open meadows of Gangtey, the fertile valleys of Punakha and the cliffside sanctuaries of Paro, this eight-day journey offers an intimate introduction to Bhutan's cultural and spiritual heritage.",
    introduction: "Some days are spent exploring centuries-old fortresses and sacred temples; others take you along village trails, across mountain passes and into the homes of local families. Raise prayer flags amidst the Himalayas, discover the traditional games of Bhutan and climb towards the legendary Tiger's Nest. Along the way, encounter a kingdom where spirituality, community and the natural world remain closely connected.",
    overview: "Beyond a first impression, another Bhutan begins to emerge. Familiar landmarks give way to longer valley views and the sacred places of Bumthang. Allow time for the drive, the conversation and the space between destinations: they are part of what makes this journey distinctive.",
    highlights: [
      { title: "A thoughtful beginning in Paro", text: "Explore the valley’s architecture and sacred paths before travelling onward." },
      { title: "Thimphu’s creative life", text: "Connect the capital’s landmarks with its arts and local perspectives." },
      { title: "Punakha at ground level", text: "Walk through cultivated landscapes and visit its riverside dzong." },
      { title: "The road towards central Bhutan", text: "Give the changing landscape and the route through Trongsa time of their own." },
      { title: "Bumthang’s sacred sites", text: "Explore around Jakar, Jambay Lhakhang and Kurjey Lhakhang with cultural context." },
      { title: "A valley beyond Jakar", text: "Consider an excursion towards Ura, with the route shaped around the season and your interests." },
    ],
    gallery: [photos.paro, photos.monks, photos.punakha, photos.weaving, photos.jakar, photos.ura, photos.kurjey, photos.flags],
    program: [
      { start: 1, end: 2, location: "Paro", title: "Sacred paths and a valley welcome", paragraphs: ["Arrive in Paro and settle in with a gentle introduction to the valley. Time around the town, Rinpung Dzong or a quieter temple can begin to connect the landscape with its cultural life.", "The second day makes room for Tiger’s Nest, if the walk suits your interests and comfort. Approach at an unhurried pace with your guide, or choose a gentler programme of temple visits and valley walking."], recommendation: "We can move the more demanding walk later in the programme if you would prefer more time to acclimatise." },
      { start: 3, end: 4, location: "Thimphu", title: "The capital, close up", paragraphs: ["Travel to Thimphu and explore the relationship between sacred places and a working capital. Visits can include the Memorial Chorten and the setting of Tashichho Dzong, fitted around local access arrangements.", "Give the following day to textiles, traditional arts and the city’s everyday life. Look more closely at a particular craft, leave space for a conversation and take in a wider view of the valley around Buddha Dordenma."], recommendation: "A particular interest in weaving or painting can become the focus of your time in the capital." },
      { start: 5, end: 6, location: "Punakha", title: "Rivers, fields and a gentler rhythm", paragraphs: ["Cross Dochula on the way to Punakha, pausing for the chortens and mountain atmosphere. Continue into the valley and settle into its different pace.", "Explore Punakha Dzong and combine time around its riverside setting with a village walk or the trail towards Khamsum Chorten. The balance of cultural visits and walking is adapted to your interests and the conditions."], recommendation: "Allow time between the landmarks to appreciate the farming landscape and small details of village life." },
      { start: 7, end: 7, location: "Punakha to Bumthang", title: "The road into central Bhutan", paragraphs: ["Set out for Bumthang via the central mountain roads and Trongsa. This is a full travel day, with breaks to stretch, rest and appreciate the changing landscape.", "Arrive around Jakar and settle in for a longer stay. The day’s timings remain responsive to road and weather conditions rather than relying on a fixed list of stops."], recommendation: "If you would like a slower drive, we can extend the journey with an additional overnight stop along the way." },
      { start: 8, end: 9, location: "Bumthang", title: "Temples and the life of a valley", paragraphs: ["Explore Bumthang’s religious heritage through places such as Jambay Lhakhang and Kurjey Lhakhang. Your guide adds the context that connects individual temples with the wider sacred landscape.", "A second day leaves space to explore further, perhaps towards Ura or along a gentler valley path. Village architecture, local food and time outdoors offer a counterpoint to the major sites."], recommendation: "Let us know whether temples, rural walking or village encounters draw you most, so we can shape your days around them." },
      { start: 10, end: 10, location: "Bumthang to Punakha", title: "A considered return west", paragraphs: ["Begin the road journey back towards the western valleys, breaking the return with an overnight stay in Punakha. This is another full day of travel, with flexible stops rather than an ambitious sightseeing schedule."], recommendation: "Longer road journeys are an important part of this route. We can discuss extra nights if you would like to spread the driving over more days." },
      { start: 11, end: 11, location: "Paro", title: "A final day in the western valley", paragraphs: ["Continue to Paro and spend the remaining time as you prefer. Revisit a favourite view, look for a carefully chosen piece of craft or enjoy a quiet afternoon in the valley before departure."] },
      { start: 12, end: 12, location: "Paro", title: "Departure from Bhutan", paragraphs: ["Transfer to the airport according to your confirmed flight arrangements, carrying home a journey that has connected the western valleys with the cultural landscapes of central Bhutan."] },
    ],
  },
  {
    days: 10, image: photos.valley.src, imageAlt: photos.valley.alt,
    destinations: ["Thimphu", "Punakha", "Paro"],
    bestTime: "March–May & September–November",
    themes: "Slow travel, local encounters & time outdoors",
    perfectFor: "Travellers who enjoy longer stays, flexible days and a private journey with room to rest or follow a curiosity.",
    lead: "Three valleys, longer stays and a little more room between plans. This ten-day private journey invites you to discover Bhutan through the encounters and landscapes that matter most to you.",
    introduction: "Rather than adding more places, give each one a little more time. Explore Thimphu through your own interests, settle into Punakha’s rural landscape and return to Paro for sacred paths or a gentler valley day. Rest, conversation and the freedom to choose are part of the programme.",
    overview: "A slower journey creates room for the things a fixed schedule can miss: another question in a weaving room, a pause beside a field, an afternoon left open. Use these ten days as a starting point, then let us refine the walks, encounters and balance of activity around you.",
    highlights: [
      { title: "Time to settle in", text: "Stay longer in each valley and give arrival, exploration and rest their own space." },
      { title: "A capital shaped around your interests", text: "Focus on craft, architecture or everyday life in Thimphu." },
      { title: "Punakha without a hurry", text: "Balance its grand dzong with gentle walks and quieter rural encounters." },
      { title: "Food and local welcome", text: "Discuss a prearranged shared meal or household visit as part of your journey." },
      { title: "Choose your Paro", text: "Make space for Tiger’s Nest or a softer day among temples, fields and the town." },
      { title: "A personal rhythm", text: "Refine each day’s pace and leave room to respond to the weather and how you feel." },
    ],
    gallery: [photos.valley, photos.weaving, photos.thimphu, photos.kitchen, photos.punakha, photos.bridge, photos.monks, photos.paro],
    program: [
      { start: 1, end: 1, location: "Thimphu", title: "Arrive and find your rhythm", paragraphs: ["Arrive in Paro and continue to Thimphu. Keep the day light, with time to settle into your accommodation and a gentle introduction to the city if you feel like exploring."], recommendation: "A slow beginning makes space for the journey ahead. There is no need to fit several visits into arrival day." },
      { start: 2, end: 3, location: "Thimphu", title: "Follow an interest into the capital", paragraphs: ["Explore the city through the themes that appeal to you: sacred architecture, traditional arts, local ingredients or the quiet observation of everyday life. Your guide helps connect recognised landmarks with the stories behind them.", "A second full day means there is room to stay longer at an arts venue, add a gentle walk or simply take a break. The programme can include Tashichho Dzong, the Memorial Chorten and the setting of Buddha Dordenma, with a considered pace between them."], recommendation: "Choose one encounter to explore more deeply instead of adding another stop." },
      { start: 4, end: 4, location: "Punakha", title: "Across Dochula, into the valley", paragraphs: ["Travel to Punakha with a pause at Dochula. Take in the chortens and mountain atmosphere, then continue towards the river valley and settle into a longer stay.", "Leave the afternoon flexible. A short village walk, a quiet pause near the river or time at your accommodation can all be part of arriving well."] },
      { start: 5, end: 6, location: "Punakha", title: "A little closer to rural life", paragraphs: ["Visit Punakha Dzong and explore its relationship with the rivers and surrounding valley. Choose a walk that suits your comfort, perhaps towards Khamsum Chorten or along a gentler village path.", "With another day in the valley, there is room for a prearranged local encounter, time around Chimi Lhakhang or an afternoon left open. We can discuss a shared meal and adapt the plan to the household’s availability."], recommendation: "Let the season and your interests lead. A thoughtful walk or meal can be more memorable than filling every hour." },
      { start: 7, end: 8, location: "Paro", title: "A valley with room to linger", paragraphs: ["Return to Paro and begin with a relaxed introduction to its town and landscape. Explore around Rinpung Dzong, or visit a quieter temple with time to appreciate the setting.", "A full day in the valley can follow your curiosity, from the National Museum to village paths and a carefully chosen craft visit. Rest is an equally welcome choice within a private programme."], recommendation: "Tell us what you would like more of at this point in the journey: conversation, culture, walking or simply time." },
      { start: 9, end: 9, location: "Paro", title: "A sacred path, at your pace", paragraphs: ["If Tiger’s Nest is part of your wish list, give it the day it deserves. Walk with a guide, take breaks and enjoy the changing views, with the plan shaped around your fitness and acclimatisation.", "If you prefer a gentler final day, stay in the valley for temple visits, a short walk or time to reflect on the journey. There is no single way to make the day meaningful."], recommendation: "We can help you decide between the monastery walk and a lower-key alternative as your journey takes shape." },
      { start: 10, end: 10, location: "Paro", title: "Departure, without the rush", paragraphs: ["Transfer to Paro airport in time for your confirmed flight. The practical arrangements are planned around departure, leaving your final memories with the places and people you have taken time to know."] },
    ],
  },
];

export const journeyItineraries = content.map((item, index) => ({
  ...journeys[index],
  ...item,
  href: `/journeys/${slugify(journeys[index].title)}/`,
}));

export const getJourneyItinerary = (path: string) => journeyItineraries.find((journey) => journey.href === path);
