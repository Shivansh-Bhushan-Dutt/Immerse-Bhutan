import { IMG, experienceNames, slugify } from "./site";

const photos = {
  market: "/images/experiences/market.jpg",
  weaving: "/images/experiences/weaving.jpg",
  kitchen: "/images/experiences/kitchen.jpg",
  painting: "/images/experiences/painting.jpg",
  dochula: "/images/experiences/dochula.jpg",
  Exp1: "/images/experiences/Exp1.jpg",
  Exp11: "/images/experiences/Exp1(1).jpg",
  Exp12: "/images/experiences/Exp1(2).jpg",
  Exp13: "/images/experiences/Exp1(3).jpg",
  Exp14: "/images/experiences/Exp1(4).jpg",
  Exp15: "/images/experiences/Exp1(5).JPG",
  Exp16: "/images/experiences/Exp1(6).JPG",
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
    quote: "Bhutanese monasteries",
    gallery: [context.Exp15, context.Exp12, context.Exp13, context.Exp11, context.Exp14, context.Exp16],
  },
  {
    image: photos.weaving, imageAlt: context.weaving.alt,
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
    gallery: [context.weaving, context.painting, context.village, context.monastery, context.market, context.landscape],
  },
  {
    image: IMG.paro, imageAlt: context.paro.alt,
    lead: "Some places ask you to arrive on foot. The walk towards Tiger’s Nest unfolds through woodland, prayer flags and changing views, with the monastery gradually revealing its place in the cliffs.",
    story: [
      "Begin early with your guide and settle into a pace that suits you. There is no need to rush the ascent: pauses along the path are a chance to take in the valley and hear about the significance of the monastery.",
      "The walk includes steep sections and steps, so the day is shaped around your comfort and acclimatisation. Your guide will explain local etiquette and the arrangements for visiting sacred spaces before you arrive.",
    ],
    duration: "Allow a half to full day, depending on pace", inspiration: "Walking, sacred places & mountain scenery", time: "Early morning start", season: "Subject to weather and trail conditions",
    highlights: [{ title: "A gradual approach", text: "Enjoy changing perspectives on the monastery and the Paro valley." }, { title: "Stories along the path", text: "Hear the cultural context that gives the walk its meaning." }, { title: "Walk at your pace", text: "Build in rests, viewpoints and time to absorb the setting." }],
    bestFor: [{ title: "Keen walkers", text: "Travellers comfortable with sustained uphill walking and steps." }, { title: "Culture seekers", text: "An opportunity to connect landscape with a sacred landmark." }],
    impact: "Staying on the established route, carrying out litter and respecting monastery rules helps care for a place that is both a visitor landmark and a living sacred site.",
    quote: "The view is memorable. The slow approach is what makes it yours.",
    gallery: [context.paro, context.landscape, context.monastery, context.village, context.dochula, context.painting],
  },
  {
    image: photos.kitchen, imageAlt: context.kitchen.alt,
    lead: "A shared table makes room for a different kind of discovery. Step into a village kitchen and experience Bhutan through seasonal ingredients, generous conversation and the pleasure of eating together.",
    story: ["Join a host for a meal arranged around the household’s routine. See what is being prepared, ask about familiar flavours and discover how simple ingredients take on a distinctly Bhutanese character.", "You might watch a dish come together or help with a small task if your host invites you. Dietary preferences are discussed beforehand, so the encounter can focus on sharing time and understanding the food on your plate."],
    duration: "Allow 2–3 hours", inspiration: "Home cooking, hospitality & local life", time: "Lunch or early evening", season: "By arrangement; menus follow the season",
    highlights: [{ title: "A household welcome", text: "Spend time with a host in a personal, informal setting." }, { title: "Local flavours", text: "Discover ingredients and cooking methods through a shared meal." }, { title: "Conversation over food", text: "Let everyday stories become part of the experience." }],
    bestFor: [{ title: "Food enthusiasts", text: "Those who enjoy learning through kitchens and conversations." }, { title: "Families & friends", text: "A relaxed shared experience adapted to dietary needs." }],
    impact: "Host-led visits recognise the time, ingredients and knowledge involved in welcoming guests. We keep groups considerate and fit the experience around the household.",
    quote: "A recipe tells you what goes into a dish. A shared table tells you a little about a life.",
    gallery: [context.kitchen, context.market, context.village, context.landscape, context.weaving, context.monastery],
  },
  {
    image: IMG.festival, imageAlt: context.festival.alt,
    lead: "A valley festival is more than a spectacle. It brings together sacred performance, family gatherings and the pleasure of belonging to a place, revealing traditions that continue to be lived.",
    story: ["Join your guide at a festival that fits your journey’s dates. Watch the gathering unfold, make sense of the dances and notice the audience as much as the performance: families, neighbours and friends sharing the occasion.", "The day follows the local programme rather than a fixed sightseeing schedule. Your guide will help you find a suitable place to watch and explain when photography, movement or conversation would be inappropriate."],
    duration: "Half day or longer, depending on the programme", inspiration: "Festivals, sacred performance & community", time: "According to the festival programme", season: "On local festival dates; confirm when planning",
    highlights: [{ title: "Performance with meaning", text: "Understand the context behind costumes, masks and movement." }, { title: "A community gathering", text: "See how a festival brings people together beyond the performance itself." }, { title: "Guided observation", text: "Enjoy the occasion with a local perspective and respectful etiquette." }],
    bestFor: [{ title: "Culture enthusiasts", text: "Travellers drawn to living traditions and performance." }, { title: "Photographers", text: "Those happy to put participation and local customs ahead of a picture." }],
    impact: "We approach festivals as guests at a community and religious occasion. Respect for space, permissions and local priorities comes before visitor convenience.",
    quote: "Watch the dancers, then look around. The gathering is part of the story too.",
    gallery: [context.festival, context.painting, context.weaving, context.monastery, context.village, context.landscape],
  },
  {
    image: IMG.valley, imageAlt: context.landscape.alt,
    lead: "Leave room in the journey for a quieter morning. In Bumthang, a gentle woodland walk invites you to listen, slow your steps and pay attention to the landscape around you.",
    story: ["Follow a route chosen with your guide for the weather and your preferred pace. This is time in nature without a summit or a distance target, with pauses for the sounds, textures and small details that usually slip by.", "The walk can be shortened or extended around your comfort. Set aside the camera for a while, enjoy a quiet stretch of path and return with a fresh appreciation for the valley’s slower rhythms."],
    duration: "Allow 1–3 hours", inspiration: "Nature, quiet walking & mindfulness", time: "Morning or late afternoon", season: "Weather permitting; route chosen locally",
    highlights: [{ title: "An unhurried route", text: "Let the pace follow your interest rather than a walking target." }, { title: "Time to notice", text: "Pause for the detail of the woodland and the wider valley." }, { title: "Room for quiet", text: "Make space for stillness within a busy journey." }],
    bestFor: [{ title: "Slow travellers", text: "Those seeking gentle outdoor time between cultural visits." }, { title: "Nature lovers", text: "An attentive walk shaped around your comfort." }],
    impact: "Small groups, established paths and a leave-no-trace approach help keep woodland visits considerate of the landscape and the people who use it.",
    quote: "There is no destination to hurry towards. For a little while, the path is enough.",
    gallery: [context.landscape, context.village, context.monastery, context.dochula, context.weaving, context.paro],
  },
  {
    image: IMG.people, imageAlt: context.archery.alt,
    lead: "Around an archery ground, competition and companionship share the same space. Discover Bhutan’s national sport through the people who play it and the social life that surrounds a match.",
    story: ["Spend time watching a local gathering with a guide who can explain what is happening beyond the shot itself. Notice the exchanges between teams, the concentration of an archer and the reactions along the ground.", "An introductory attempt can be discussed where a suitable instructor, equipment and safe setting are available. Watching a match is an experience in its own right, leaving room for conversation without interrupting play."],
    duration: "Allow 1–2 hours", inspiration: "Sport, friendship & everyday traditions", time: "Daytime, according to local play", season: "By arrangement, subject to weather and availability",
    highlights: [{ title: "Beyond the target", text: "Discover the social rhythm of a local archery gathering." }, { title: "A guide’s introduction", text: "Understand the play, equipment and etiquette." }, { title: "A personal encounter", text: "Make time to watch, ask questions and meet participants when appropriate." }],
    bestFor: [{ title: "Curious travellers", text: "A lively introduction to everyday Bhutanese culture." }, { title: "Sports enthusiasts", text: "Those interested in the relationship between sport and community." }],
    impact: "Visits follow the players’ routine, with permission for introductions and photographs. Any participation takes place only with appropriate instruction and a safe setup.",
    quote: "The target draws your eye. The friendship around it is what stays with you.",
    gallery: [context.archery, context.village, context.landscape, context.market, context.festival, context.monastery],
  },
  {
    image: photos.dochula, imageAlt: context.dochula.alt,
    lead: "Prayer flags mark a way of seeing the landscape as well as a path through it. Follow a mountain route where movement, memory and sacred detail meet in the open air.",
    story: ["Choose a walk with your guide that fits your interests and walking comfort. Along the way, pause at viewpoints and small sacred landmarks to understand how the route belongs to the lives of the surrounding communities.", "Weather shapes the views, and the day leaves space for that uncertainty. Rather than pursuing a single photograph, take time for the changing light, the sound of flags and the stories held along the path."],
    duration: "Allow 2–4 hours, depending on the route", inspiration: "Walking, sacred landscapes & mountain views", time: "Morning start", season: "Subject to weather and local trail conditions",
    highlights: [{ title: "A route to suit you", text: "Choose gentle paths or a longer walk with your guide." }, { title: "Sacred details", text: "Learn the context of prayer flags and landmarks along the way." }, { title: "Open perspectives", text: "Leave time for viewpoints and quiet stretches of trail." }],
    bestFor: [{ title: "Walkers", text: "Travellers who enjoy combining scenery with cultural context." }, { title: "Reflective travellers", text: "Those looking for a quieter way to encounter a place." }],
    impact: "We use established routes, leave sacred objects undisturbed and keep what we carry out of the landscape. The walk adapts to local conditions rather than pressing on regardless.",
    quote: "Some stories are carried in words. Others are written into a path.",
    gallery: [context.dochula, context.landscape, context.paro, context.monastery, context.village, context.painting],
  },
  {
    image: photos.painting, imageAlt: context.painting.alt,
    lead: "A painted detail can hold an entire world of meaning. Look closely at Bhutanese art, where careful line, colour and symbolism turn patient handwork into a way of telling stories.",
    story: ["Explore traditional painting with a local guide, taking time to understand how an image is constructed and why its details matter. The setting may be a working studio or a suitable arts venue, arranged around the people and places available during your visit.", "Ask about tools, training and the discipline behind the work. Where access allows, watch an artist at work and follow the small, deliberate decisions that are easy to miss in a finished painting."],
    duration: "Allow 1–2 hours", inspiration: "Art, symbolism & traditional skills", time: "Daytime, by appointment", season: "Throughout the year, subject to venue access",
    highlights: [{ title: "Learn to look", text: "Explore the stories and symbols within a painted image." }, { title: "Process and patience", text: "Understand the careful work behind a finished piece." }, { title: "A maker’s perspective", text: "Ask questions about training, materials and creative practice." }],
    bestFor: [{ title: "Art enthusiasts", text: "A thoughtful introduction to Bhutanese visual traditions." }, { title: "Creative travellers", text: "Those who enjoy looking closely and understanding process." }],
    impact: "Respect for artists’ time, image permissions and the meaning of sacred work guides the visit. Thoughtful purchases can support skilled practice directly.",
    quote: "The closer you look, the more a painted detail has to say.",
    gallery: [context.painting, context.weaving, context.monastery, context.festival, context.village, context.landscape],
  },
  {
    image: IMG.village, imageAlt: context.village.alt,
    lead: "Away from the road, a valley reveals itself through ordinary moments. Spend time around a farmhouse in Punakha and discover the relationship between household, field and season.",
    story: ["A host-led visit makes room for conversation about everyday routines and the landscape that sustains them. Depending on the season, you may see work around the fields or spend more time in the house over tea.", "The visit is shaped by the household rather than a staged programme. Walk gently, ask before entering personal spaces and let your guide help turn a brief introduction into a considerate exchange."],
    duration: "Allow 2–3 hours", inspiration: "Rural life, farming & hospitality", time: "Daytime, around the host’s routine", season: "By arrangement; activities vary with the agricultural season",
    highlights: [{ title: "A valley at ground level", text: "See the connections between homes, fields and seasonal work." }, { title: "Host-led conversation", text: "Hear about everyday life from the people who live it." }, { title: "Time over tea", text: "Leave room for an informal welcome and questions." }],
    bestFor: [{ title: "Slow travellers", text: "Those interested in the everyday life behind the scenery." }, { title: "Families", text: "An approachable encounter with food, farming and household routines." }],
    impact: "Small, prearranged visits respect privacy and recognise the host’s time. We work around household priorities and avoid interrupting agricultural work.",
    quote: "A landscape feels different once you have heard the stories of a home within it.",
    gallery: [context.village, context.kitchen, context.market, context.landscape, context.weaving, context.monastery],
  },
  {
    image: IMG.bumthang, imageAlt: "Traditional architecture in the Bumthang valley",
    lead: "As the day settles, conversation can become its own journey. An evening of folk stories offers a quieter encounter with the memories, humour and imagination of a place.",
    story: ["Gather with a local host and a guide who can help carry the conversation between languages. Stories may touch on a valley, a childhood memory or a familiar local tale, following the host’s interests rather than a scripted performance.", "There is room to listen and to share a little of your own world. Keep the group small, let the evening unfold naturally and enjoy the intimacy of a story told in the place it belongs."],
    duration: "Allow 1–2 hours", inspiration: "Oral traditions, conversation & local voices", time: "Early evening", season: "Throughout the year, by prior arrangement",
    highlights: [{ title: "A local voice", text: "Listen to stories through the perspective of your host." }, { title: "An intimate setting", text: "Enjoy a small gathering with time for questions." }, { title: "A shared exchange", text: "Let conversation move both ways rather than becoming a performance." }],
    bestFor: [{ title: "Story lovers", text: "Those drawn to memory, language and oral traditions." }, { title: "Small groups", text: "Travellers who value a quiet evening of conversation." }],
    impact: "Hosts choose what they wish to share. Recording and photography require permission, and the encounter recognises storytelling as time and knowledge generously offered.",
    quote: "A story is a small invitation to see a place through someone else’s eyes.",
    gallery: [context.village, context.monastery, context.kitchen, context.festival, context.painting, context.landscape],
  },
  {
    image: photos.dochula, imageAlt: context.dochula.alt,
    lead: "At Dochula, the journey pauses among chortens and mountain air. It is a place to step out of the car, look slowly and discover how a road crossing can become a moment of reflection.",
    story: ["Stop with your guide while travelling between Thimphu and Punakha. Walk around the chortens, hear about their context and take time to notice the relationship between the sacred setting and the wider landscape.", "On a clear day the view opens out; on a misty one the atmosphere becomes more intimate. The visit adapts to the weather, with an optional short walk discussed according to local conditions and your comfort."],
    duration: "Allow 45–90 minutes, excluding the drive", inspiration: "Sacred architecture, mountain scenery & gentle walking", time: "Daylight, weather permitting", season: "Throughout the year, subject to road and weather conditions",
    highlights: [{ title: "Among the chortens", text: "Explore the architecture with cultural context from your guide." }, { title: "A mountain pause", text: "Take in the atmosphere and views when the weather allows." }, { title: "Beyond a photo stop", text: "Make room for a short walk and a slower appreciation of the setting." }],
    bestFor: [{ title: "Culture & landscape lovers", text: "A natural pause on a journey between the valleys." }, { title: "Gentle explorers", text: "Travellers who enjoy short walks with time to reflect." }],
    impact: "Respectful movement around sacred structures, careful use of paths and taking litter away help preserve the setting for local visitors and travellers alike.",
    quote: "Even a journey between places deserves a little time to stand still.",
    gallery: [context.dochula, context.landscape, context.monastery, context.village, context.paro, context.painting],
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
