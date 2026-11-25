import type { CSSProperties } from "react";
import { IMG, destinations, journeys, slugify } from "@/data/site";
import { Arrow, Button, Link } from "../ui";
import { Journal } from "../journal";
import { Newsletter } from "../newsletter";
import { TravelIdeas } from "../travel-ideas";
import { TravelIdeasOverview } from "../travel-ideas-overview";

function HeroArt() {
  return (
    <section className="hero-art">
      <img
        className="hero-image"
        src="/Banner.png"
        alt="A Bhutanese monastery in a Himalayan valley"
        fetchPriority="high"
      />
      <div className="hero-copy">
        <h1>Curators</h1>
        <p>of INTERESTING TRAVEL STORIES</p>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <main>
      <HeroArt />
      <section className="manifesto">
        <img
          className="manifesto-image"
          src="/Texture.png"
          alt="A river and prayer-flag bridge in a Bhutanese valley"
          loading="lazy"
          decoding="async"
        />
        <p>
          If you are an explorer and drawn to the magic of the Himalayas,<br /> If travel is a fresh choice where rare encounters find you,<br />If you are drawn to the art of doing less and observing more,<br /> If your heart longs for moments of stillness making time yours,<br /> Then come, discover an exuberant expression of Bhutan, for the world, Bhutan, make it yours! 
          <br /><br />
          <em>Then come, discover Bhutan with us.</em>
        </p>
      </section>
      <section
        className="story photo-section"
        style={{ "--bg": `url(${IMG.story})` } as CSSProperties}
      >
        <div className="shade" />
        <div className="story-copy">
          <span className="eyebrow light">Bhutan with Immerse </span>
          <h2>Our Story</h2>
          <p>
            Of all the Himalayan countries, Bhutan holds a rare allure for travellers drawn to the romance of the past and the charm of a world that moves at its own pace. 
            <br />Begin to discover Bhutan through the people, places and encounters that make it so special. 
          </p>
          <Button href="/about/">Read Our Story</Button>
        </div>
      </section>
      <TravelIdeas />
      <TravelIdeasOverview />
      <section className="destination-section section-pad dark-section">
        <div className="destination-intro">
          <span className="eyebrow light">Four distinct valleys</span>
          <h2>
            Explore
            <br />
            Bhutan
          </h2>
          <p>
            From pine-clad Paro to Bumthang's sacred valleys, discover a kingdom of dramatic
            landscapes, intricate architecture and living traditions.
          </p>
          <Link href="/explore-bhutan/">
            Explore all <Arrow />
          </Link>
        </div>
        <div className="destination-grid">
          {destinations.map(([name, image], i) => (
            <Link
              className="destination-card"
              href={`/explore-bhutan/${name.toLowerCase()}/`}
              key={name}
            >
              <div className="image-wrap">
                <img loading="lazy" decoding="async" src={image} alt={`${name}, Bhutan`} />
              </div>
              <span>0{i + 1}</span>
              <h3>{name}</h3>
            </Link>
          ))}
        </div>
      </section>
      <section
        className="experiences photo-section"
        style={{ "--bg": `url(${IMG.festival})` } as CSSProperties}
      >
        <div className="shade" />
        <div>
          <span className="eyebrow light">Meet the kingdom</span>
          <h2>
            Authentic Bhutan
            <br />
            Experiences
          </h2>
          <p>
            Go beyond celebrated landmarks to discover the people, traditions and everyday
            encounters that reveal Bhutan's true character.
          </p>
          <Button href="/experiences/">Explore experiences</Button>
        </div>
      </section>
      <section className="journeys section-pad">
        <header className="section-heading">
          <span className="eyebrow">Travel slowly. Look closely.</span>
          <h2>
            Journeys Through
            <br />
            the Kingdom
          </h2>
          <p>
            A selection of thoughtful journeys, offering different ways to discover Bhutan's
            landscapes, culture and living traditions.
          </p>
        </header>
        <div className="journey-list">
          {journeys.map((j, i) => (
            <article className={i % 2 ? "reverse" : ""} key={j.title}>
              <div className="journey-image">
                <img loading="lazy" decoding="async" src={j.image} alt="" />
              </div>
              <div className="journey-copy">
                <span>0{i + 1}</span>
                <p className="meta">{j.meta}</p>
                <h3>{j.title}</h3>
                <p>{j.text}</p>
                <Link href={`/journeys/${slugify(j.title)}/`}>
                  View journey <Arrow />
                </Link>
              </div>
            </article>
          ))}
        </div>
        <div className="center">
          <Button href="/journeys/">Explore all journeys</Button>
        </div>
      </section>
      <section className="sustainability section-pad">
        <div className="loop-art" aria-hidden="true">
          <svg viewBox="0 0 600 500">
            <path d="M79 361C-18 221 113 68 263 160c106 65 48 216 169 195 91-15 119-141 36-196-98-65-254 31-233 181 19 140 190 153 279 50" />
            <path d="M118 398c61 32 102 37 155 10" />
          </svg>
          <span>LAND • PEOPLE • CULTURE</span>
        </div>
        <div className="sustain-copy">
          <span className="eyebrow light">Our shared responsibility</span>
          <h2>
            Travel
            <br />
            <em>Thoughtfully</em>
          </h2>
          <div className="two-copy">
            <p>
              To travel through Bhutan is to enter a delicate relationship between landscape,
              culture and community. We approach that privilege with humility.
            </p>
            <p>
              Our philosophy favours local partnerships, cultural respect, environmental care and
              visitor practices that leave room for places to remain themselves.
            </p>
          </div>
          <Button href="/sustainability/" light>
            Our sustainability philosophy
          </Button>
        </div>
      </section>
      <Journal />
      <Newsletter />
    </main>
  );
}

