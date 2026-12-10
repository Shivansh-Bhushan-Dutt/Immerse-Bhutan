import { articles, journalHref } from "@/data/site";
import { EditorialCards } from "./editorial-cards";

export function Journal() {
  return (
    <section className="local-stories journal-preview" aria-labelledby="journal-heading">
      <div className="local-stories-inner">
        <header className="local-stories-heading">
          <h2 id="journal-heading">Stories from Bhutan</h2>
          <p>
            Explore Bhutan through the voices, traditions and everyday experiences that make the kingdom extraordinary.
          </p>
        </header>
        <EditorialCards items={articles.map((article) => ({
          title: article.title,
          image: article.image,
          description: article.excerpt,
          href: journalHref(article),
        }))} />
      </div>
    </section>
  );
}

