import { IMG, articles, destinations, experienceNames, journalHref, journeys, routeInfo, slugify } from "./site";
import { companyPages } from "./company-pages";

export type PageInfo = { title: string; eyebrow: string; intro: string; image: string };

export const travelIdeas = [
  ["Cultural", "Living traditions, sacred architecture and conversations with local makers.", IMG.festival],
  ["Adventure", "Mountain paths, forest walks and journeys into Bhutan's open landscapes.", IMG.tiger],
  ["Wellness", "Quiet valleys, restorative walks and time to reconnect at your own pace.", IMG.valley],
  ["Family", "Shared discoveries, welcoming hosts and flexible journeys for different generations.", IMG.village],
  ["Slow Travel", "Longer stays, fewer transfers and more time for the people you meet along the way.", IMG.river],
];

export const detailRoutes: Record<string, PageInfo> = Object.fromEntries([
  ...destinations.map(([title, image]) => [`/explore-bhutan/${slugify(title)}/`, {
    title, image, eyebrow: "Explore Bhutan",
    intro: `Discover ${title} through its landscapes, living traditions and locally informed experiences.`,
  }]),
  ...journeys.map((item) => [`/journeys/${slugify(item.title)}/`, {
    title: item.title, image: item.image, intro: item.text, eyebrow: item.meta,
  }]),
  ...experienceNames.map((title, i) => [`/experiences/${slugify(title)}/`, {
    title, image: [IMG.people, IMG.village, IMG.festival, IMG.tiger][i % 4],
    eyebrow: "Authentic experiences", intro: "Meet the people and everyday traditions that give Bhutan its character.",
  }]),
  ...articles.map((article) => [journalHref(article), {
    title: article.title, image: article.image, eyebrow: article.cat,
    intro: "Field notes and local perspectives from the Immerse Bhutan travel journal.",
  }]),
  ...travelIdeas.map(([title, intro, image]) => [`/travel-ideas/${slugify(title)}/`, {
    title: `${title} in Bhutan`, intro, image, eyebrow: "Travel ideas",
  }]),
]);

export const journalCategories = ["travel-stories", "good-questions", "hyperlocal"];
export const paths = [
  "/", ...Object.keys(routeInfo), "/journey-enquiry/", "/travel-ideas/", "/privacy/", "/terms/",
  ...journalCategories.map((category) => `/travel-journal/${category}/`),
  ...Object.keys(detailRoutes),
  ...Object.keys(companyPages),
];

export function getPageInfo(path: string): PageInfo {
  if (path in companyPages) return companyPages[path as keyof typeof companyPages];
  if (path === "/") return {
    title: "Meaningful Bhutan Journeys", eyebrow: "Immerse Bhutan",
    intro: "Explore Bhutan with curated journeys, authentic local experiences and thoughtful travel planning.", image: IMG.hero,
  };
  if (routeInfo[path]) return routeInfo[path];
  if (detailRoutes[path]) return detailRoutes[path];
  if (path === "/privacy/" || path === "/terms/") return {
    ...routeInfo["/contact/"], title: path === "/privacy/" ? "Privacy Policy — Local Preview" : "Terms & Conditions — Local Preview",
  };
  const category = path.split("/").filter(Boolean).at(-1);
  if (journalCategories.includes(category || "")) return {
    ...routeInfo["/travel-journal/"], title: articles.find((article) => slugify(article.cat) === category)!.cat,
  };
  if (path === "/travel-ideas/") return { ...detailRoutes["/travel-ideas/cultural/"], title: "Travel Ideas" };
  return { ...routeInfo["/contact/"], title: "Plan your Bhutan journey", eyebrow: "Journey enquiry" };
}
