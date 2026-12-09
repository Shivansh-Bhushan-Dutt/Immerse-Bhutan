import { getJourneyItinerary, journeyItineraries } from "@/data/journey-itineraries";
import { regions, regionHref } from "@/data/regions";
import credits from "../../../public/images/regions/credits.json";
import { Button, Link } from "../ui";
import { ExperienceGallery } from "../experience-gallery";
import { JourneySectionNav } from "../journey-section-nav";
import { Newsletter } from "../newsletter";

function JourneyFactIcon({ kind }: { kind: "duration" | "season" | "themes" }) {
  return (
    <svg viewBox="0 0 64 64" className="journey-fact-icon" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {kind === "duration" ? <><rect x="12" y="15" width="40" height="38" rx="2" /><path d="M12 26h40M22 10v11m20-11v11M22 35h4m12 0h4M22 44h4m12 0h4" /></> : kind === "season" ? <><circle cx="32" cy="32" r="12" /><path d="M32 5v9m0 36v9M5 32h9m36 0h9M13 13l7 7m24 24 7 7M13 51l7-7m24-24 7-7" /></> : <><path d="M32 53C14 52 7 43 7 29c10 0 18 6 25 16 7-10 15-16 25-16 0 14-7 23-25 24Z" /><path d="M32 45C18 34 18 21 24 13c4 3 7 7 8 12 1-5 4-9 8-12 6 8 6 21-8 32Zm0 0V8" /></>}
    </svg>
  );
}

function CustomiseJourney({ href, compact = false }: { href: string; compact?: boolean }) {
  return (
    <aside className={`journey-customise${compact ? " journey-customise-final" : ""}`} aria-label="Customise this itinerary">
      <div><h3>Make This Itinerary Yours</h3><p>Tell us what draws you to Bhutan. We will refine the length, pace, places to stay and experiences around your interests.</p></div>
      <Button href={href}>Enquire Now</Button>
    </aside>
  );
}

export function JourneyPage({ path }: { path: string }) {
  const journey = getJourneyItinerary(path)!;
  const enquiryHref = `/journey-enquiry/?journey=${encodeURIComponent(journey.title)}`;
  const related = journeyItineraries.filter((item) => item.href !== journey.href);
  const photoCredits = credits.filter((credit) => [journey.image, ...journey.gallery.map((photo) => photo.src), ...related.map((item) => item.image)].includes(credit.image));

  return (
    <main className="journey-page">
      <header className="journey-hero"><img src={journey.image} alt={journey.imageAlt} width={1920} height={1000} fetchPriority="high" /><h1>{journey.title}</h1></header>
      <JourneySectionNav />
      <section id="introduction" className="journey-introduction journey-shell" aria-labelledby="journey-introduction-heading">
        <h2 id="journey-introduction-heading">{journey.title}</h2>
        <p className="journey-lead">{journey.lead}</p>
        <p>{journey.introduction}</p>
        <dl className="journey-facts">
          <div><JourneyFactIcon kind="duration" /><dt>Recommended Duration</dt><dd>{journey.days - 1} Nights, {journey.days} Days</dd></div>
          <div><JourneyFactIcon kind="season" /><dt>Best Time to Travel</dt><dd>{journey.bestTime}</dd></div>
          <div><JourneyFactIcon kind="themes" /><dt>Signature Themes</dt><dd>{journey.themes}</dd></div>
        </dl>
        <p className="journey-audience"><strong>Perfect For:</strong> {journey.perfectFor}</p>
        <p className="journey-destinations"><strong>Destinations:</strong> {journey.destinations.map((name, index) => {
          const region = regions.find((item) => item.name === name);
          return <span key={name}>{index > 0 && ", "}{region ? <Link href={regionHref(region)}>{name}</Link> : name}</span>;
        })}</p>
      </section>
      <section id="description" className="journey-description journey-shell" aria-labelledby="journey-highlights-heading">
        <div className="journey-highlights"><h2 id="journey-highlights-heading">Program Highlights</h2><p>The encounters and places that give this journey its character:</p><ul>{journey.highlights.map((highlight) => <li key={highlight.title}><strong>{highlight.title}:</strong> {highlight.text}</li>)}</ul></div>
        <aside className="journey-perspective"><p>{journey.overview}</p></aside>
      </section>
      <section id="gallery" className="journey-gallery journey-shell" aria-labelledby="journey-gallery-heading">
        <h2 id="journey-gallery-heading" className="sr-only">{journey.title} in Pictures</h2>
        <ExperienceGallery images={journey.gallery} label={`${journey.title} photographs`} variant="masonry" />
      </section>
      <section id="itinerary" className="journey-program journey-shell" aria-labelledby="journey-program-heading">
        <h2 id="journey-program-heading">Detailed Program</h2>
        {journey.program.map((day, index) => (
          <div key={day.start}>
            <section className="journey-day" aria-labelledby={`journey-day-${day.start}`}>
              <h3 id={`journey-day-${day.start}`}>Day {day.start}{day.end !== day.start ? `–${day.end}` : ""}: {day.location} <span aria-hidden="true">|</span> {day.title}</h3>
              {day.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {day.recommendation && <p className="journey-recommendation"><strong>Recommendation:</strong> {day.recommendation}</p>}
            </section>
            {index === 0 && <CustomiseJourney href={enquiryHref} />}
          </div>
        ))}
        <p className="journey-planning-note">This is a suggested private journey. The sequence and experiences are refined around your interests, confirmed travel arrangements, local access and conditions.</p>
        <CustomiseJourney href={enquiryHref} compact />
      </section>
      <section className="journey-related journey-wide-shell" aria-labelledby="journey-related-heading"><h2 id="journey-related-heading">Other Journeys You Might Also Like</h2><div className="journey-related-grid">{related.map((item) => <Link href={item.href} key={item.href} className="journey-related-card"><img src={item.image} alt={item.imageAlt} width={600} height={400} loading="lazy" decoding="async" /><h3>{item.title}</h3><p>{item.meta}</p></Link>)}</div></section>
      <div className="journey-wide-shell"><details className="journey-photo-credits"><summary>Photography credits</summary><ul>{photoCredits.map((credit) => <li key={credit.image}><a href={credit.source} target="_blank" rel="noreferrer">{credit.title.replace(/^File:/, "")}</a>{" — "}{credit.author}{" · "}<a href={credit.licenseUrl} target="_blank" rel="noreferrer">{credit.license}</a>{". Displayed with a crop; region photographs converted to WebP."}</li>)}</ul></details></div>
      <nav className="journey-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/journeys/">Journeys</Link><span aria-hidden="true">/</span><span aria-current="page">{journey.title}</span></nav>
      <Newsletter />
    </main>
  );
}
