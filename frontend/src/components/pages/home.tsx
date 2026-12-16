import type { CSSProperties } from "react";
import { IMG, destinations } from "@/data/site";
import { Button, Link } from "../ui";
import { Journal } from "../journal";
import { Newsletter } from "../newsletter";
import { TravelIdeas } from "../travel-ideas";
import { TravelIdeasOverview } from "../travel-ideas-overview";
import { LocalStories } from "../local-stories";

function HeroArt() {
  return (
    <section className="hero-art">
      <img
        className="hero-image"
        src="/Banner.jpeg"
        alt="A Bhutanese monastery in a Himalayan valley"
        fetchPriority="high"
      />
      <div className="hero-copy">
        <h1>Curators</h1>
        <p>of INTERESTING TRAVEL STORIES</p>
      </div>
      <p className="hero-intro">
        <span>If you are an explorer and drawn to the magic of the Himalayas,</span>
        <span>If travel is a fresh choice where rare encounters find you,</span>
        <span>If you are drawn to the art of doing less and observing more,</span>
        <span>If your heart longs for moments of stillness making time yours,</span>
        <span>Then come, discover an exuberant expression of Bhutan, for the world, Bhutan, make it yours!</span>
      </p>
    </section>
  );
}

export function Home() {
  return (
    <main>
      <HeroArt />
      {/* <section className="manifesto">
        <img
          className="manifesto-image"
          src="/Texture.png"
          alt="A river and prayer-flag bridge in a Bhutanese valley"
          loading="lazy"
          decoding="async"
        />
        <p>
          If you are an explorer and drawn to the magic of the Himalayas,<br /> If travel is a fresh choice where rare encounters find you,
          <br />If you are drawn to the art of doing less and observing more,<br /> If your heart longs for moments of stillness making time yours,<br /> Then come, discover an exuberant expression of Bhutan, for the world, Bhutan, make it yours! 
        </p>
      </section> */}
      <section
        className="story photo-section"
        style={{ "--bg": `url(${IMG.story})` } as CSSProperties}
      >
        <div className="shade" />
        <div className="story-copy">
          <h2>Our Story</h2>
          <p>
            Of all the Himalayan countries, Bhutan holds a rare allure for travellers drawn<br /> to the romance of the past and the charm of a world that moves at its own pace. 
            <br />Begin to discover Bhutan through the people, places and encounters that make it so special. 
          </p>
          <Button href="/about/">Read More</Button>
        </div>
      </section>
      <TravelIdeasOverview />
      {/* <TravelIdeas /> */}
      <section className="destination-section section-pad dark-section">
        <div className="destination-intro">
          {/* <span className="eyebrow light">Destinations</span> */}
          <h2>Destinations</h2>
          <p>
            We invite you to discover Bhutan with us, exploring its Himalayan landscapes, ancient monasteries, vibrant festivals and living traditions through thoughtfully curated journeys 
            and authentic encounters that bring you closer to the heart of this remarkable kingdom.
          </p>
          <Link href="/explore-bhutan/">
            Explore All 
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
          {/* <span className="eyebrow light">Meet the kingdom</span> */}
          <h2>
            Authentic Travel Experiences
          </h2>
          <p>
            Step beyond the familiar and discover the other side of Bhutan with Immerse. You will be amazed as you move from ancient traditions and sacred journeys to intimate cultural encounters. 
            And in between, there are quiet moments that awaken curiosity, deepen connections, and bring you closer to the soul of this remarkable kingdom.
          </p>
          <Button href="/experiences/">Explore More</Button>
        </div>
      </section>
      <LocalStories />   
        <section className="sustainability section-pad">
          <div className="sustain-copy">
            <span className="eyebrow light">
              Our shared responsibility
            </span>
            <h2>
              Travel
              <br />
              <em>Thoughtfully</em>
            </h2>
            <div className="two-copy">
              <p>
                To travel through Bhutan is to enter a delicate relationship between landscape, culture and community. We approach that privilege with humility.
              </p>
              <p>
                Our philosophy favours local partnerships, cultural respect, environmental care and visitor practices that leave room for places to remain themselves.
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

