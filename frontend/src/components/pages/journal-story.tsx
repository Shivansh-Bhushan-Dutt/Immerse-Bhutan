import { notFound } from "next/navigation";
import { articles, getJournalArticle, journalHref, slugify } from "@/data/site";
import { journalStoryContent } from "./journal-story-content";
import credits from "../../../public/images/regions/credits.json";
import { EditorialCards } from "../editorial-cards";
import { Newsletter } from "../newsletter";
import { Link } from "../ui";

export function JournalStoryPage({ path }: { path: string }) {
  const story = getJournalArticle(path);
  if (!story || story.cat !== "Travel Stories") notFound();
  const content = journalStoryContent[story.id];
  const Body = content?.Body;
  const related = articles.filter((article) => article.id !== story.id).slice(0, 3);
  const photoCredits = credits.filter((credit) => [story.image, ...(content?.photographs || [])].includes(credit.image));

  return (
    <main className="journal-story-page">
      <article aria-labelledby="journal-story-title">
        <header className="journal-story-title journal-story-shell">
          <h1 id="journal-story-title">{story.title}</h1>
        </header>
        <figure className="journal-story-cover journal-story-shell">
          <img src={story.image} alt={story.imageAlt} fetchPriority="high" />
        </figure>

        <div className="journal-story-body journal-story-shell">
          <p className="journal-story-byline">
            <Link href={`/travel-journal/${slugify(story.cat)}/`}>{story.cat}</Link>
            <span aria-hidden="true"> · </span>
            <time dateTime={story.dateTime}>{story.date}</time>
          </p>
          {Body ? <Body /> : <p className="journal-story-intro">{story.excerpt}</p>}
        </div>
      </article>

      <section className="local-stories journal-story-related" aria-labelledby="related-stories-heading">
        <div className="local-stories-inner">
          <header className="local-stories-heading"><h2 id="related-stories-heading">Related Stories</h2></header>
          <EditorialCards items={related.map((article) => ({ title: article.title, image: article.image, description: article.excerpt, href: journalHref(article) }))} />
        </div>
      </section>
      <nav className="journal-story-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link><span aria-hidden="true">/</span>
        <Link href="/travel-journal/">Travel Journal</Link><span aria-hidden="true">/</span>
        <Link href={`/travel-journal/${slugify(story.cat)}/`}>Travel Stories</Link><span aria-hidden="true">/</span>
        <span aria-current="page">{story.title}</span>
      </nav>
      <Newsletter />
    </main>
  );
}
