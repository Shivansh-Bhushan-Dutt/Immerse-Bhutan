"use client";

import { useState } from "react";
import { IMG } from "@/data/site";

const ideas = [
  { title: "Cultural Journeys", sub: "Stories, rituals & heritage", image: IMG.festival },
  { title: "Adventure & Outdoors", sub: "Trails, valleys & wild places", image: IMG.valley },
  { title: "Wellness & Mindfulness", sub: "Space to breathe deeply", image: IMG.hero },
  { title: "Family Holidays", sub: "Discoveries to share", image: IMG.river },
  { title: "Slow Travel", sub: "Fewer places, richer moments", image: IMG.people },
];

export function TravelIdeas() {
  const [active, setActive] = useState(0);

  return (
    <section id="ideas" className="travel-inspiration" aria-labelledby="travel-ideas-heading">
      <div className="ideas-shell">
        <div className="ideas-heading-row">
          <div>
            <span className="eyebrow">Find your inspiration</span>
            <h2 id="travel-ideas-heading">Travel in your own way</h2>
          </div>
          <p>
            There is no single way to experience Bhutan. Follow an old mountain trail, share stories
            over tea, or simply give yourself room to be still.
          </p>
        </div>
        <div className="ideas-editorial">
          <div id="travel-idea-photo" className="idea-photo">
            {ideas.map((idea, i) => (
              <img
                key={idea.title}
                src={idea.image}
                alt={active === i ? idea.title : ""}
                aria-hidden={active !== i}
                loading="lazy"
                decoding="async"
                className={active === i ? "active" : ""}
              />
            ))}
            <div className="photo-count" aria-live="polite" aria-atomic="true">
              <span className="sr-only">Image </span>
              {String(active + 1).padStart(2, "0")} <i aria-hidden="true" />
              <span className="sr-only"> of </span>05
            </div>
          </div>
          <div className="ideas-selector" aria-label="Travel inspiration">
            {ideas.map((idea, i) => (
              <button
                key={idea.title}
                type="button"
                className={active === i ? "active" : ""}
                aria-pressed={active === i}
                aria-controls="travel-idea-photo"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                <span className="idea-number">{String(i + 1).padStart(2, "0")}</span>
                <strong>{idea.title}</strong>
                <small>{idea.sub}</small>
                <span className="idea-arrow" aria-hidden="true">→</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
