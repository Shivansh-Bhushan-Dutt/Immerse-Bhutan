import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailPage, ListingPage, PageHero, StandardPage, TravelIdeasPage } from "@/components/pages/content";
import { Button } from "@/components/ui";
import { detailRoutes, getPageInfo, journalCategories, paths } from "@/data/routes";
import { companyPages } from "@/data/company-pages";
import { ExperiencesPage, ExperienceDetailPage } from "@/components/pages/experiences";
import { getExperience } from "@/data/experiences";
import { DestinationsPage, RegionPage } from "@/components/pages/destinations";
import { getRegion } from "@/data/regions";
import { JourneyPage } from "@/components/pages/journey";
import { getJourneyItinerary } from "@/data/journey-itineraries";
import { JournalStoryPage } from "@/components/pages/journal-story";
import { getJournalArticle, journalHref } from "@/data/site";
import { ContactPage } from "@/components/pages/contact";

type Props = { params: Promise<{ slug: string[] }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return paths.filter((path) => path !== "/").map((path) => ({ slug: path.split("/").filter(Boolean) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const path = `/${(await params).slug.join("/")}/`;
  if (!paths.includes(path)) return {};
  const info = getPageInfo(path);
  const journalArticle = getJournalArticle(path);
  const canonical = journalArticle ? journalHref(journalArticle) : path;
  return {
    title: info.title, description: info.intro, alternates: { canonical },
    openGraph: { title: info.title, description: info.intro, images: [info.image], type: "website", url: canonical },
    ...(path === "/privacy/" || path === "/terms/" ? { robots: { index: false, follow: false } } : {}),
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const path = `/${slug.join("/")}/`;
  if (!paths.includes(path)) notFound();
  if (path in companyPages) {
    const info = companyPages[path as keyof typeof companyPages];
    return <main><PageHero info={info} /><section className="company-page section-pad"><h2>{info.heading}</h2><p>{info.text}</p><Button href="/contact/">{info.cta}</Button></section></main>;
  }
  if (path === "/explore-bhutan/") return <DestinationsPage />;
  if (path === "/contact/") return <ContactPage />;
  if (getRegion(path)) return <RegionPage path={path} />;
  if (path === "/journeys/") return <ListingPage kind="journeys" />;
  if (getJourneyItinerary(path)) return <JourneyPage path={path} />;
  if (path === "/experiences/") return <ExperiencesPage />;
  if (getExperience(path)) return <ExperienceDetailPage path={path} />;
  if (path === "/travel-journal/" || (slug[0] === "travel-journal" && slug.length === 2 && journalCategories.includes(slug[1]))) {
    return <ListingPage kind="journal" category={slug[1]} />;
  }
  if (path === "/privacy/" || path === "/terms/") return (
    <main className="legal-page section-pad">
      <span className="eyebrow">Local development preview</span>
      <h1>{path === "/privacy/" ? "Privacy policy" : "Terms & conditions"}</h1>
      <p>This page is a placeholder for the local preview. Immerse Bhutan's approved policies have not been supplied.</p>
      <p>Enquiries and newsletter signups in this preview are saved on this computer. No email is sent and no booking or payment is taken. Use test details while reviewing the site.</p>
      <p>Before publication, replace this page with approved policies and configure the business contact details, data retention and subscriber management process.</p>
      <Button href="/contact/">Contact Immerse Bhutan</Button>
    </main>
  );
  if (path === "/travel-ideas/") return <TravelIdeasPage />;
  if (getJournalArticle(path)?.cat === "Travel Stories") return <JournalStoryPage path={path} />;
  if (detailRoutes[path]) return <DetailPage path={path} />;
  return <StandardPage path={path} />;
}
