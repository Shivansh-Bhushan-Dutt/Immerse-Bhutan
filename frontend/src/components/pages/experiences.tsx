import { experiences, getExperience } from "@/data/experiences";
import { Link, Button } from "../ui";
import { Newsletter } from "../newsletter";
import { ExperienceGallery } from "../experience-gallery";

type Experience = (typeof experiences)[number];

function ExperienceCards({ items }: { items: Experience[] }) {
  return (
    <div className="experience-card-grid">
      {items.map((experience) => (
        <Link className="experience-card" href={experience.href} key={experience.href}>
          <div className="experience-card-photo">
            <img src={experience.image} alt={experience.imageAlt} loading="lazy" decoding="async" width={600} height={400} />
          </div>
          <h2>{experience.title}</h2>
        </Link>
      ))}
    </div>
  );
}

function ExperienceBreadcrumb({ title }: { title?: string }) {
  return (
    <nav className="experience-breadcrumb" aria-label="Breadcrumb">
      <Link href="/" aria-label="Home">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="m3 10 9-7 9 7M5 9v12h5v-7h4v7h5V9" /></svg>
      </Link>
      {title ? <><Link href="/experiences/">Experiences</Link><span aria-hidden="true">»</span><span aria-current="page">{title}</span></> : <span aria-current="page">Experiences</span>}
    </nav>
  );
}

export function ExperiencesPage() {
  return (
    <main className="experience-page">
      <section className="experience-index-intro">
        <h1>Experiences</h1>
        <h2 className="experience-index-lead">Discover Bhutan through stories that bring together art, culture and everyday life. With local perspectives to guide you, explore the details, traditions and encounters that give each valley its character.</h2>
        <p>Follow a mountain path, step into a weaving room or share a village kitchen table. From sacred places and colourful festivals to the quiet routines of a farmhouse, these experiences invite you to look closer and make a connection with the people who call Bhutan home.</p>
        <p>Explore our curated encounters below. Each can become part of a personal journey, shaped around your curiosity, your pace and the season.</p>
      </section>
      <section className="experience-container experience-index-cards" aria-label="Explore Bhutan experiences">
        <ExperienceCards items={experiences} />
        <ExperienceBreadcrumb />
      </section>
      <Newsletter />
    </main>
  );
}

export function ExperienceDetailPage({ path }: { path: string }) {
  const experience = getExperience(path)!;
  const position = experiences.indexOf(experience);
  const related = [1, 2, 3].map((offset) => experiences[(position + offset) % experiences.length]);
  return (
    <main className="experience-page">
      <div className="experience-banner">
        <img src={experience.image} alt={experience.imageAlt} width={1920} height={640} fetchPriority="high" />
      </div>
      <article>
        <header className="experience-story">
          <h1>{experience.title}</h1>
          <h2 className="experience-story-lead">{experience.lead}</h2>
          {experience.story.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </header>
        <div className="experience-details-band"><h2>Experience Details</h2></div>
        <div className="experience-container experience-detail-columns">
          <div className="experience-detail-copy">
            <section>
              <h2>Experience Details</h2>
              <dl>
                {[ ["Duration", experience.duration], ["Inspiration", experience.inspiration], ["Recommended Time of Day", experience.time], ["Seasonality", experience.season]].map(([label, value]) => (
                  <div key={label}><dt>{label}:</dt>{" "}<dd>{value}</dd></div>
                ))}
              </dl>
            </section>
            <section>
              <h2>Experience Highlights</h2>
              <ul>{experience.highlights.map((item) => <li key={item.title}><strong>{item.title}:</strong> {item.text}</li>)}</ul>
            </section>
            <section>
              <h2>Best for</h2>
              <ul>{experience.bestFor.map((item) => <li key={item.title}><strong>{item.title}:</strong> {item.text}</li>)}</ul>
            </section>
            <section><h2>Social Impact</h2><p>{experience.impact}</p></section>
          </div>
          <aside className="experience-quote"><blockquote>“{experience.quote}”</blockquote></aside>
        </div>
        <section className="experience-container experience-pictures" aria-labelledby="experience-pictures-heading">
          <h3 id="experience-pictures-heading">{experience.title} in Pictures</h3>
          <p>A glimpse into Bhutan's monastic tradition of philosophical debate, where monks engage in spirited exchanges of questions and arguments, keeping centuries-old traditions of Buddhist scholarship alive.</p>
          <ExperienceGallery images={experience.gallery} />
          <ExperienceBreadcrumb title={experience.title} />
        </section>
      </article>
      <section className="experience-related" aria-labelledby="more-experiences-heading">
        <div className="experience-container">
          <h2 id="more-experiences-heading">More Experiences</h2>
          <p>We invite you into our world of vivid landscapes and living traditions.</p>
          <ExperienceCards items={related} />
        </div>
      </section>
      <Newsletter />
    </main>
  );
}
