"use client";

import { useEffect, useState } from "react";

const sections = [
  ["introduction", "Introduction"],
  ["description", "Description"],
  ["gallery", "Gallery"],
  ["itinerary", "Itinerary"],
] as const;

export function JourneySectionNav() {
  const [active, setActive] = useState<string>("introduction");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const nav = document.getElementById("journey-section-navigation");
      const offset = (nav?.getBoundingClientRect().bottom || 160) + 32;
      let current: string = "introduction";
      for (const [id] of sections) {
        if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= offset) current = id;
      }
      setActive(current);
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <nav id="journey-section-navigation" className="journey-section-nav" aria-label="Journey sections">
      {sections.map(([id, label]) => <a href={`#${id}`} key={id} aria-current={active === id ? "location" : undefined}>{label}</a>)}
    </nav>
  );
}
