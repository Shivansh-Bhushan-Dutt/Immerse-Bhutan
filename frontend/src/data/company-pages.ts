import { IMG } from "./site";

export const companyPages = {
  "/guests-speak/": {
    title: "Guests Speak", eyebrow: "Traveller voices", image: IMG.valley,
    intro: "The moments, encounters and memories that stay with you after a Bhutan journey.",
    heading: "Share your Bhutan story",
    text: "Would you like to share your experience of travelling through Bhutan? Get in touch with our team to contribute your story or tell us about the moments that mattered to you.",
    cta: "Share your experience",
  },
  "/career/": {
    title: "Careers", eyebrow: "People behind the journeys", image: IMG.people,
    intro: "A shared interest in Bhutan, thoughtful travel and meaningful local connections.",
    heading: "Start a conversation",
    text: "Interested in working with Immerse Bhutan? Tell us about your experience, interests and connection to Bhutan using our contact form.",
    cta: "Introduce yourself",
  },
} as const;
