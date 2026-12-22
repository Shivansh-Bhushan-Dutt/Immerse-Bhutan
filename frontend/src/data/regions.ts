import { IMG } from "./site";

export type RegionSlug = "paro" | "thimphu" | "punakha" | "gangtey" | "bumthang";
type Photo = { src: string; alt: string };
type Region = {
  slug: RegionSlug;
  name: string;
  tagline: string;
  summary: string;
  intro: string;
  image: string;
  imageAlt: string;
  story: [string, string];
  placesIntro: string;
  highlights: { title: string; text: string }[];
  seasons: { title: string; text: string }[];
  explore: string;
  culture: string;
  perspective: string;
  why: [string, string];
  gallery: Photo[];
};

const photo = (name: string) => `/images/regions/${name}.webp`;

export const regions: Region[] = [
  {
    slug: "paro", name: "Paro", tagline: "A valley of sacred paths and first discoveries",
    summary: "Cliffside monasteries, riverside dzongs and the gentle rhythm of a farming valley.",
    intro: "Paro is a generous introduction to Bhutan: a wide valley of fields and traditional houses, a river running beneath fortress walls, and sacred paths reaching into the mountains. Tiger’s Nest draws the eye towards the cliffs, but the valley rewards time on the ground too. Wander through town, pause at a quiet temple and let your first encounters unfold at a gentler pace.",
    image: IMG.paro, imageAlt: "Paro Taktsang, the Tiger’s Nest monastery, perched on the cliffs above Paro",
    story: [
      "For many travellers, Paro is where Bhutan first comes into focus. The arrival is memorable, yet it is the smaller details that begin to make the valley personal: painted timber windows, prayer wheels beside a temple and paths leading away from the main street into cultivated fields.",
      "Give the valley room in your journey. Balance a more active day on the Tiger’s Nest trail with time around Rinpung Dzong, the National Museum and the town itself. A local perspective brings meaning to the buildings and landscapes, while a flexible pace leaves space for the unexpected.",
    ],
    placesIntro: "Begin with the valley’s celebrated landmarks, then leave time for the lanes, fields and quieter sacred places between them.",
    highlights: [
      { title: "Paro Taktsang", text: "The approach to Tiger’s Nest is part of the encounter: a climb through woodland, changing views and a final arrival at the cliffside monastery. Plan the walk around your fitness, acclimatisation and the conditions on the day." },
      { title: "Rinpung Dzong", text: "Above the Paro Chhu, the dzong gives the valley one of its most recognisable views. Take time to appreciate its setting, the approach over the river and the architectural details your guide helps bring into focus." },
      { title: "National Museum", text: "The museum offers context for the art, objects and traditions you encounter across Bhutan. Pair it with a walk in the valley to connect what you have seen indoors with the living landscape outside." },
      { title: "Kyichu Lhakhang & village paths", text: "Make room for a quieter temple visit and an unhurried walk among the valley’s houses and fields. These smaller encounters give a different perspective on a place often associated with a single famous view." },
    ],
    seasons: [
      { title: "Spring & autumn", text: "Comfortable walking conditions and the possibility of clear valley views make these rewarding seasons for combining culture with time outdoors." },
      { title: "Winter", text: "Cold mornings and evenings call for warm layers; build walks around daylight and the weather." },
      { title: "Summer", text: "The valley becomes greener, with rain shaping the day’s walks and views. Keep the programme flexible." },
    ],
    explore: "Combine temple visits, museum time and village walks. Allow a separate day for Tiger’s Nest rather than fitting it around arrival or a rushed transfer.",
    culture: "Paro’s temples and dzong belong to an active religious and community life. Dress respectfully, follow your guide’s advice and ask before photographing people or sacred interiors.",
    perspective: "Paro is more than an arrival point. Stay long enough for its celebrated monastery and its quieter valley life to become parts of the same story.",
    why: ["Choose Paro for a first encounter with Bhutan that brings landscape, architecture and sacred tradition together. Its famous walk can be a highlight, while gentler days reveal a different side of the valley.", "We shape your time around the experience you want, with room for rest, local context and the practical demands of walking at altitude."],
    gallery: [
      { src: IMG.paro, alt: "Tiger’s Nest monastery in Paro" },
      { src: photo("paro-dzong"), alt: "Rinpung Dzong in the Paro valley" },
      { src: photo("paro-valley"), alt: "Fields and mountain slopes in the Paro valley" },
      { src: photo("kyichu"), alt: "Kyichu Lhakhang in Paro" },
    ],
  },
  {
    slug: "thimphu", name: "Thimphu", tagline: "Where living traditions meet a changing capital",
    summary: "Sacred landmarks, creative workshops and everyday encounters in Bhutan’s capital.",
    intro: "Thimphu invites you to see Bhutan in the present tense. Monastic courtyards and sacred landmarks sit alongside workshops, market stalls and the daily movement of a capital city. Look beyond a list of sights and you find a place where people continue to practise inherited skills while making space for new ideas. Explore with curiosity, and the city begins to tell its own story.",
    image: photo("thimphu-dzong"), imageAlt: "Tashichho Dzong in Thimphu",
    story: [
      "The pleasure of Thimphu lies in its contrasts and connections. A visit to a dzong or chorten can lead naturally into a conversation about the city’s working life; a woven textile can open a story about identity, skill and the value of time.",
      "Balance the capital’s best-known landmarks with encounters in its markets and arts spaces. We leave room for your interests, whether that means looking more closely at a painting, understanding the work behind a handwoven cloth or simply watching an ordinary day unfold.",
    ],
    placesIntro: "Discover the capital through its sacred architecture, its viewpoints and the makers and markets that bring texture to everyday life.",
    highlights: [
      { title: "Tashichho Dzong", text: "Set beside the Wang Chhu, the dzong is a powerful introduction to the relationship between Bhutanese architecture, government and monastic life. A guided visit adds context to the courtyards and the building’s place in the city." },
      { title: "Buddha Dordenma", text: "Above the city, the Buddha Dordenma gives a different perspective on the valley. Combine time at the landmark with a pause to take in the wider setting, fitting the visit around local access arrangements." },
      { title: "Textiles & traditional arts", text: "Follow your interests into the world of weaving, painting and skilled handwork. Learn to notice the materials, patterns and patient decisions behind objects that might otherwise pass as decoration." },
      { title: "Markets & city life", text: "Stalls, local ingredients and the movement of a working city offer an informal counterpoint to the monumental sights. Explore at a considerate pace, with time to ask questions and make a connection." },
    ],
    seasons: [
      { title: "Spring & autumn", text: "Milder days suit a mix of city walks and viewpoints, with outdoor plans adjusted to the weather." },
      { title: "Winter", text: "Clear days can be rewarding, while cold mornings and evenings favour a balance of outdoor visits and time in museums or workshops." },
      { title: "Summer", text: "Rain brings a greener valley. Keep indoor arts and cultural visits in the plan alongside time outdoors." },
    ],
    explore: "Mix the dzong, chorten and viewpoints with arts venues, textiles and local food. A day that follows your curiosity is often more rewarding than a crowded checklist.",
    culture: "Thimphu is a lived-in capital as well as a cultural destination. Be considerate in working spaces and religious settings, and let local hosts guide the pace of any encounter.",
    perspective: "The city’s landmarks introduce Thimphu. Its makers, markets and conversations help you understand the Bhutan that is being lived today.",
    why: ["Choose Thimphu for a closer look at the meeting of tradition and contemporary life. It is a natural place to explore craft, architecture and the everyday rhythms of Bhutan’s capital.", "Your time can follow a particular interest, from textiles and sacred art to food and photography, with a thoughtful balance between recognised landmarks and smaller encounters."],
    gallery: [
      { src: photo("thimphu-dzong"), alt: "Tashichho Dzong, Thimphu" },
      { src: photo("buddha-dordenma"), alt: "The Buddha Dordenma statue above Thimphu" },
      { src: "/images/experiences/weaving.jpg", alt: "A Bhutanese artisan working at a traditional loom" },
      { src: "/images/experiences/market.jpg", alt: "Chillies on sale at a market in Bhutan" },
    ],
  },
  {
    slug: "punakha", name: "Punakha", tagline: "Where rivers, rice fields and history meet",
    summary: "A riverside dzong, cultivated terraces and village walks in a gentler valley.",
    intro: "Punakha changes the rhythm of a Bhutan journey. Rivers gather below the walls of its dzong, cultivated terraces follow the contours of the valley and paths lead towards villages and hilltop chortens. There is grandeur here, but also an invitation to slow down: cross a bridge, walk beside the fields and discover the landscape through the lives that continue within it.",
    image: photo("punakha-dzong"), imageAlt: "Punakha Dzong beside the rivers in Punakha",
    story: [
      "The meeting of the Pho Chhu and Mo Chhu gives Punakha a memorable setting. Its dzong is a natural starting point, yet the valley’s character extends well beyond a single building into farms, villages and the paths that connect them.",
      "Give yourself time for a walk as well as a visit. A route through the fields or towards a chorten changes your perspective, making the valley more than a view from the road. We shape each day around the season, the conditions and your preferred pace.",
    ],
    placesIntro: "Move between riverside architecture, village paths and hilltop views, leaving space to appreciate the valley between its landmarks.",
    highlights: [
      { title: "Punakha Dzong", text: "The dzong’s riverside setting is one of the valley’s defining sights. Explore with a guide who can put its architecture and significance into context, and leave time to appreciate the approach as well as the interior spaces open to visitors." },
      { title: "Khamsum Yulley Namgyal Chorten", text: "A walk through cultivated land and uphill towards the chorten brings together landscape and sacred architecture. Take the ascent at your own pace and enjoy the perspective over the valley when conditions allow." },
      { title: "Chimi Lhakhang", text: "Combine a temple visit with the approach through village surroundings. Your guide can explain the stories associated with the place and help you understand the setting as part of a living community." },
      { title: "River bridges & village paths", text: "A bridge crossing or a gentle walk offers time to notice the river, the fields and the small details of rural life. Choose a route that suits your comfort and the day’s conditions." },
    ],
    seasons: [
      { title: "Spring & autumn", text: "These seasons offer rewarding opportunities for valley walks and cultural visits, with the landscape changing through the farming year." },
      { title: "Winter", text: "Punakha’s lower valley can be a welcome contrast to colder highland stops. Layers are still useful for cool mornings and evenings." },
      { title: "Summer", text: "Expect lush fields and rain. Plan outdoor activities around local weather and river conditions." },
    ],
    explore: "Pair the dzong with village walks, a chorten trail and time beside the rivers. More active experiences can be discussed around your interests and the conditions during your stay.",
    culture: "Farming and religious life give the valley its character. Stay on agreed paths through cultivated areas, respect private spaces and follow local guidance at temples and the dzong.",
    perspective: "Punakha’s beauty is not only in its grand dzong. It is also in the meeting of river, field and village, best discovered with time to walk.",
    why: ["Choose Punakha for a change of pace: scenic walking, an exceptional riverside setting and time to appreciate the connection between farming landscapes and sacred places.", "We build in space around the major sights, so a valley walk, a village encounter or a quiet pause by the river can become a meaningful part of the journey."],
    gallery: [
      { src: photo("punakha-dzong"), alt: "Punakha Dzong in its riverside setting" },
      { src: photo("punakha-bridge"), alt: "The suspension bridge in Punakha" },
      { src: photo("khamsum-chorten"), alt: "Khamsum Yulley Namgyal Chorten in the Punakha valley" },
      { src: photo("chimi-lhakhang"), alt: "Chimi Lhakhang in Punakha" },
    ],
  },
  {
    slug: "gangtey", name: "Gangtey", tagline: "Open meadows, sacred traditions and the valley of the cranes",
    summary: "Monastery visits, village paths and wintering black-necked cranes in the Phobjikha Valley.",
    intro: "Gangtey invites you into the open landscapes of the Phobjikha Valley, where a monastery looks across meadows and forested slopes. Walk between village surroundings and quiet woodland, learn about the valley’s conservation work and leave time simply to take in the view. In winter, black-necked cranes add another reason to look closely at this landscape and the people who care for it.",
    image: IMG.gangtey, imageAlt: "The broad Phobjikha Valley near Gangtey beneath clouds and forested hills",
    story: [
      "The pleasure of Gangtey is in the relationship between its sacred places and its open valley. Gangtey Goemba gives context to the area’s religious heritage, while the surrounding paths bring you closer to a landscape of working farms, villages and wetland habitat.",
      "Give the valley time beyond a brief stop on the road. Balance a monastery visit with a considered walk and a conversation about conservation. During the cranes’ winter stay, watch from a respectful distance and let local guidance shape your time around their habitat.",
    ],
    placesIntro: "Discover the monastery and the valley together, with time for local paths, village life and an introduction to crane conservation.",
    highlights: [
      { title: "Gangtey Goemba", text: "The monastery is an important centre of the Nyingma tradition associated with Pema Lingpa. Explore its architecture and setting with a local guide, observing the customs of an active place of worship." },
      { title: "Phobjikha Valley", text: "Take in the broad valley, its cultivated surroundings and wetland landscape. Keep to suitable paths and leave room for the land to remain a habitat as well as a place to visit." },
      { title: "Gangtey Nature Trail", text: "A guided walk connects woodland, meadow views and village surroundings. Choose a route that suits your comfort, the weather and local access advice, with time to pause along the way." },
      { title: "Black-necked Crane Education Centre", text: "Learn about the valley’s winter visitors and the conservation work associated with their habitat. In crane season, follow local advice on quiet observation and keep a generous distance from the birds." },
    ],
    seasons: [
      { title: "Autumn & winter", text: "The wintering cranes make this a rewarding time for birdwatching when they are present. Their arrival and departure follow the season, so confirm local observations when planning. Prepare for cold mornings and evenings." },
      { title: "Spring", text: "Combine monastery visits with valley walks as conditions allow. The changing landscape offers its own appeal after the winter crane season." },
      { title: "Summer", text: "Rain brings greener views and can affect trails and road journeys. Keep outdoor plans flexible and bring suitable footwear." },
    ],
    explore: "Pair Gangtey Goemba with a valley walk and a visit focused on conservation. Allow time to settle into the landscape rather than adding Gangtey as a rushed diversion between longer drives.",
    culture: "The monastery, farms and villages belong to an active community. Follow temple guidance, ask before photographing people, and respect the valley’s wetland habitat and its seasonal birds.",
    perspective: "Gangtey rewards a quiet approach: a slow walk, a wider view and an understanding that the landscape is shared with the people and wildlife who depend on it.",
    why: ["Choose Gangtey for open landscapes, contemplative walks and a closer connection with Bhutan’s conservation story. It offers a different rhythm from the busier valleys and makes a natural addition to a journey shaped around culture and time outdoors.", "We plan your visit around your walking preferences, the mountain weather and the season, with space for local context and unhurried discovery."],
    gallery: [
      { src: IMG.gangtey, alt: "The Phobjikha Valley and its forested hills" },
      { src: "/images/regions/gangtey-monastery.webp", alt: "The decorated façade of Gangtey Goemba" },
      { src: "/images/experiences/Exp2(4).jpg", alt: "Gangtey village and its monastery among mountain slopes" },
    ],
  },
  {
    slug: "bumthang", name: "Bumthang", tagline: "Sacred valleys, quiet paths and enduring traditions",
    summary: "Temple trails, traditional villages and time to explore Bhutan’s central valleys.",
    intro: "Bumthang draws you further into Bhutan’s central valleys, where sacred places, traditional houses and open landscapes invite a slower journey. Around Jakar and beyond, temples carry stories that continue to matter to the people who visit them. Follow a valley path, look closely at a woven textile or sit with a local story: the pleasure here is in allowing a place to reveal itself gradually.",
    image: photo("jakar-dzong"), imageAlt: "Jakar Dzong in Bumthang",
    story: [
      "Bumthang offers a different sense of scale and time. The journey into the central valleys is part of the experience, and a longer stay makes room to explore beyond a quick sequence of temple stops.",
      "Use Jakar as a starting point for sacred sites and valley walks, then look further towards villages such as Ura. Your interests might lead towards religious history, traditional craft or simply time outdoors. We connect those threads without losing the space between them.",
    ],
    placesIntro: "Explore sacred landmarks around Jakar and give the surrounding valleys time of their own, with a balance of temples, villages and open-air discovery.",
    highlights: [
      { title: "Jakar Dzong", text: "The dzong is a landmark of the valley around Jakar and a starting point for understanding the area’s architecture and setting. Take time to look beyond the walls to the landscape that surrounds it." },
      { title: "Jambay Lhakhang", text: "A visit to this temple opens a conversation about Bumthang’s religious heritage. Learn with a local guide, observing the etiquette of a place that remains important to worshippers." },
      { title: "Kurjey Lhakhang", text: "The temple complex is associated with Guru Rinpoche and holds a significant place in Bumthang’s sacred landscape. A guided visit helps connect its stories with the wider cultural journey through the valleys." },
      { title: "Ura & the valley villages", text: "Look beyond Jakar towards clustered village houses and a more rural rhythm. A considered village walk makes space for architecture, landscapes and respectful encounters with everyday life." },
    ],
    seasons: [
      { title: "Spring & autumn", text: "These are rewarding times for combining temple visits with valley walks. Festival interests should be planned around the local calendar." },
      { title: "Winter", text: "Prepare for cold days and nights. A slower programme can balance time outdoors with cultural visits and warm pauses." },
      { title: "Summer", text: "The valleys become greener, with rain influencing walking plans and road journeys. Allow flexibility in the itinerary." },
    ],
    explore: "Allow several unhurried days for temples, villages and walks, rather than treating Bumthang as a brief extension. The journeys between valleys are part of its appeal.",
    culture: "Bumthang’s sacred places hold meaning beyond their history. Visit quietly, respect prayer and ritual, and let local context guide photography and movement through temple spaces.",
    perspective: "The central valleys reward the traveller who leaves time between destinations. Here, a quiet path can be as memorable as the temple at its end.",
    why: ["Choose Bumthang for a deeper journey into Bhutan’s religious heritage and central landscapes. It suits travellers drawn to quiet exploration and the relationship between sacred sites and everyday life.", "We keep the programme spacious enough for longer road journeys, thoughtful temple visits and the simple pleasure of spending time in a valley."],
    gallery: [
      { src: photo("jakar-dzong"), alt: "Jakar Dzong in Bumthang" },
      { src: photo("jambay-lhakhang"), alt: "Jambay Lhakhang in Bumthang" },
      { src: photo("ura-village"), alt: "Ura village in the Bumthang region" },
      { src: photo("kurjey-lhakhang"), alt: "Kurjey Lhakhang in Bumthang" },
    ],
  },
];

export const regionHref = (region: Pick<Region, "slug">) => `/explore-bhutan/${region.slug}/`;
export const getRegion = (path: string) => regions.find((region) => regionHref(region) === path);
