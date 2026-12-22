import { regions, regionHref, getRegion } from "@/data/regions";
import { slugify } from "@/data/site";
import credits from "../../../public/images/regions/credits.json";
import { BhutanMap } from "../bhutan-map";
import { ExperienceGallery } from "../experience-gallery";
import { Newsletter } from "../newsletter";
import { Button, Link } from "../ui";
import { PageBanner } from "../page-banner";

function DestinationBreadcrumb({ name }: { name?: string }) {
  return (
    <nav className="destination-breadcrumb" aria-label="Breadcrumb">
      <Link href="/">Home</Link><span aria-hidden="true">/</span>
      {name ? <><Link href="/explore-bhutan/">Explore Bhutan</Link><span aria-hidden="true">/</span><span aria-current="page">{name}</span></> : <span aria-current="page">Explore Bhutan</span>}
    </nav>
  );
}

function DestinationMark({ kind = "temple" }: { kind?: "temple" | "people" | "compass" }) {
  return (
    <svg className="destination-mark" viewBox="0 0 140 100" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {kind === "temple" ? <>
        <path d="M23 79h94M30 79V44h80v35M24 44h92l-12-10H36l-12 10ZM44 34V23h52v11M38 23h64L90 13H50L38 23ZM58 79V58h24v21M70 5v8" />
        <path d="M40 53h8v10h-8zM92 53h8v10h-8zM56 27v7m14-7v7m14-7v7M30 70h28m24 0h28" />
      </> : kind === "people" ? <>
        <circle cx="70" cy="28" r="12" /><circle cx="35" cy="36" r="10" /><circle cx="105" cy="36" r="10" />
        <path d="M48 83V63a22 22 0 0 1 44 0v20M16 83V65a19 19 0 0 1 26-18m56 0a19 19 0 0 1 26 18v18M58 64v19m24-19v19" />
      </> : <>
        <circle cx="70" cy="49" r="34" /><path d="m84 29-7 27-21 13 7-27 21-13ZM70 9V3m0 92v-6M30 49h-6m92 0h-6M63 42l14 14" />
      </>}
    </svg>
  );
}

function PlanYourJourney() {
  const ideas = [
    { title: "Tailor-Made Holidays", text: "Your interests, your pace. A personal journey shaped around the Bhutan you want to discover.", href: "/journey-enquiry/", image: "/images/regions/paro-valley.webp", alt: "Fields and mountains in the Paro valley" },
    { title: "Private Group Journeys", text: "Bring your own circle of friends or family and share the pleasure of discovering somewhere together.", href: "/journey-enquiry/?journey=Private%20Group%20Journey", image: "/images/experiences/Exp1.jpg", alt: "Monks gathered outside a temple in Bhutan" },
    { title: "Immersive Thinking", text: "Follow a curiosity into the art, food, sacred traditions and everyday life of a place.", href: "/experiences/", image: "/images/experiences/weaving.jpg", alt: "A Bhutanese artisan at a traditional loom" },
  ];
  return (
    <section className="destination-plan destination-shell">
      <header className="destination-section-heading"><h2>Plan Your Next Journey</h2><p>The people you meet make a place memorable. Let us connect the valleys, stories and encounters into a journey that feels personal to you.</p></header>
      <div className="destination-plan-grid">
        {ideas.map((idea) => <Link href={idea.href} key={idea.title} className="destination-plan-card"><img className="destination-plan-photo" src={idea.image} alt={idea.alt} width={280} height={280} loading="lazy" decoding="async" /><h3>{idea.title}</h3><p>{idea.text}</p></Link>)}
      </div>
      <Button href="/travel-ideas/">Explore More</Button>
    </section>
  );
}

export function DestinationsPage() {
  return (
    <main className="destination-page">
      <PageBanner title="Explore Bhutan" image="/images/regions/punakha-dzong.webp" imageAlt="Punakha Dzong and its riverside setting in Bhutan" breadcrumbs={[{ label: "Explore Bhutan" }]} fullHeight />
      <section className="destination-introduction destination-index-introduction" aria-labelledby="destination-introduction-heading">
        <h2 id="destination-introduction-heading">A kingdom of valleys, each with a story of its own</h2>
        <p>Bhutan is a landscape of connections: mountain paths and sacred places, working fields and creative hands, stories carried between one valley and the next. From Paro’s cliffside monastery to the daily life of Thimphu, the rivers of Punakha, Gangtey’s open landscapes and the sacred valleys of Bumthang, every place offers a different way into the kingdom.</p>
        <p>Choose a region on the map and begin to discover its character. We will help you bring these places together at a pace that makes room for the people and moments along the way.</p>
      </section>
      <section className="destination-shell destination-map-section" aria-labelledby="bhutan-regions-heading">
        <div className="destination-map-art"><BhutanMap /></div>
        <div className="destination-region-cards">
          <h2 id="bhutan-regions-heading" className="sr-only">Explore Bhutan’s {regions.length} regions</h2>
          {regions.map((region) => <Link className="destination-region-card" href={regionHref(region)} key={region.slug}>
            <div className="destination-region-photo"><img src={region.image} alt={region.imageAlt} width={480} height={640} loading="lazy" decoding="async" /></div>
            <h3>{region.name}</h3>
          </Link>)}
        </div>
      </section>
      <PlanYourJourney />
      <Newsletter />
    </main>
  );
}

export function RegionPage({ path }: { path: string }) {
  const region = getRegion(path)!;
  const otherRegions = regions.filter((item) => item.slug !== region.slug);
  const imagePaths = new Set([region.image, ...region.gallery.map((image) => image.src)]);
  const photoCredits = credits.filter((item) => imagePaths.has(item.image));
  return (
    <main className="destination-page">
      <header className="destination-introduction region-introduction"><h1>{region.name}</h1><h2>{region.tagline}</h2><p>{region.intro}</p></header>
      <div className="region-banner"><img src={region.image} alt={region.imageAlt} width={1920} height={760} fetchPriority="high" /></div>
      <article>
        <section className="destination-shell region-story" aria-label={`Discover ${region.name}`}>
          <DestinationMark />
          <div className="region-story-columns">{region.story.map((text) => <p key={text}>{text}</p>)}</div>
        </section>
        <section className="destination-shell region-places" aria-labelledby="region-places-heading">
          <header className="destination-section-heading"><h2 id="region-places-heading">Explore {region.name}</h2><p>{region.placesIntro}</p></header>
          <div className="region-places-grid">
            <BhutanMap active={region.slug} />
            <div className="region-places-links"><h3>Places to discover</h3><ul>{region.highlights.map((place) => <li key={place.title}><a href={`#${region.slug}-${slugify(place.title)}`}>{place.title}</a></li>)}</ul><p>Explore the stories behind these places below, or choose another valley on the map.</p></div>
          </div>
        </section>
        <div className="region-factsheet-band"><h2>{region.name} Factsheet</h2></div>
        <div className="destination-shell region-factsheet">
          <div className="region-factsheet-copy">
            <section><h2>When to Go</h2><ul>{region.seasons.map((season) => <li key={season.title}><strong>{season.title}:</strong> {season.text}</li>)}</ul></section>
            <section><h2>What to Explore</h2><p>{region.explore}</p></section>
            <section><h2>Culture &amp; Local Life</h2><p>{region.culture}</p></section>
          </div>
          <aside className="region-perspective"><p>{region.perspective}</p></aside>
        </div>
        <section className={`destination-shell region-gallery${region.gallery.length === 3 ? " region-gallery-three" : ""}`} aria-labelledby="region-gallery-heading">
          <header className="destination-section-heading"><h2 id="region-gallery-heading">{region.name} in Pictures</h2><p>A few glimpses to inspire a closer look.</p></header>
          <ExperienceGallery images={region.gallery} label={`${region.name} photographs`} />
        </section>
        <section className="destination-shell region-why">
          <div className="region-why-intro"><h2>Why {region.name}?</h2>{region.why.map((text) => <p key={text}>{text}</p>)}<Button href={`/journey-enquiry/?journey=${encodeURIComponent(`Discover ${region.name}`)}`}>Plan Your {region.name} Journey</Button></div>
          <div className="region-highlight-stories">{region.highlights.map((place) => <section id={`${region.slug}-${slugify(place.title)}`} key={place.title}><h3>{place.title}</h3><p>{place.text}</p></section>)}</div>
        </section>
      </article>
      <section className="destination-shell region-others" aria-labelledby="other-regions-heading">
        <header className="destination-section-heading"><h2 id="other-regions-heading">Our Other Regions</h2><p>Let your journey continue into another valley.</p></header>
        <div className="region-other-grid">{otherRegions.map((item) => <Link className="region-other-card" href={regionHref(item)} key={item.slug}><img src={item.image} alt={item.imageAlt} width={600} height={400} loading="lazy" decoding="async" /><h3>{item.name}</h3></Link>)}</div>
      </section>
      {/* {photoCredits.length > 0 && <details className="destination-shell destination-photo-credits">
        <summary>Photograph credits</summary>
        <ul>{photoCredits.map((item) => <li key={item.image}><a href={item.source} target="_blank" rel="noreferrer">{item.title}</a> by {item.author}, <a href={item.licenseUrl} target="_blank" rel="noreferrer">{item.license}</a>. Resized and cropped for display.</li>)}</ul>
      </details>} */}
      <DestinationBreadcrumb name={region.name} />
      <Newsletter />
    </main>
  );
}
