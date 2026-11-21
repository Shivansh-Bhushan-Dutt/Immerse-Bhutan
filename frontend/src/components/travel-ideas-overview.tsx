import { Arrow, Button, Link } from "./ui";

const journeyStyles = [
  {
    title: "Tailor-Made Journeys",
    description: "Personal journeys designed around your interests, your preferred pace and the encounters that matter most to you.",
    href: "/journey-enquiry/",
  },
  {
    title: "Exclusive Group Journeys",
    description: "Thoughtfully curated private departures for friends, families and small groups who want to share the discovery.",
    href: "/journeys/",
  },
  {
    title: "Immersive Thinking",
    description: "Go deeper—with local perspectives, time for conversation and the freedom to understand a place beyond its landmarks.",
    href: "/experiences/",
  },
];

export function TravelIdeasOverview() {
  return (
    <section id="travel-ideas" className="travel-ideas-overview section-pad" aria-labelledby="travel-ideas-overview-heading">
      <div className="travel-ideas-intro">
        <svg className="travel-ideas-mark" viewBox="0 0 180 120" aria-hidden="true">
          <path d="M20 96c30-35 36-73 59-62 18 9 5 34 22 43 13 7 24-21 37-10 9 7 7 19 22 25M54 88V49m-10 15h20M105 65c15-25 28-28 41-19" />
          <circle cx="81" cy="19" r="10" />
        </svg>
        <span className="eyebrow">Ways to travel</span>
        <h2 id="travel-ideas-overview-heading">Travel Ideas</h2>
        <p>
          Bhutan rewards curiosity. Our journeys are built around what moves you—culture, mountain
          trails, family discoveries or the simple pleasure of travelling slowly.
        </p>
        <p>
          Each is an invitation, not a prescription. We listen, refine and create a journey that
          feels entirely your own.
        </p>
        <Button href="/travel-ideas/">Explore more</Button>
        <Link className="travel-ideas-question" href="/travel-journal/good-questions/">
          Have a question about Bhutan? Explore our Good Questions <Arrow />
        </Link>
      </div>
      <div className="journey-style-list">
        {journeyStyles.map((style, index) => (
          <article key={style.title}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h3>{style.title}</h3>
              <p>{style.description}</p>
              <Link href={style.href}>Discover <Arrow /></Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
