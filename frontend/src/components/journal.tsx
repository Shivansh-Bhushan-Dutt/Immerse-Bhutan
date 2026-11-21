import { articles, journalHref } from "@/data/site";
import { Arrow, Button, Link } from "./ui";

export function Journal() {
  return (
    <section className="journal section-pad">
      <header className="section-heading">
        <span className="eyebrow">Field notes & local voices</span>
        <h2>Stories from Bhutan</h2>
        <p>
          Explore Bhutan through the voices, traditions and everyday experiences that make the
          kingdom extraordinary.
        </p>
      </header>
      <div className="article-grid">
        {articles.map((a) => (
          <article key={a.title}>
            <Link href={journalHref(a)}>
              <div className="article-image">
                <img loading="lazy" decoding="async" src={a.image} alt={a.title} />
              </div>
              <div className="article-meta">
                <span>{a.cat}</span>
                <time>{a.date}</time>
              </div>
              <h3>{a.title}</h3>
              <span className="read-link">
                Read story <Arrow />
              </span>
            </Link>
          </article>
        ))}
      </div>
      <div className="center">
        <Button href="/travel-journal/">Explore our journal</Button>
      </div>
    </section>
  );
}

