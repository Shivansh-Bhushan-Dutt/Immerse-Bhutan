"use client";

import { useRef, useState } from "react";

export function ExperienceGallery({ images, label = "Experience photographs", variant = "grid" }: { images: { src: string; alt: string }[]; label?: string; variant?: "grid" | "masonry" }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0);
  const change = (offset: number) => setActive((current) => (current + offset + images.length) % images.length);

  return (
    <>
      <div className={`experience-gallery-grid${variant === "masonry" ? " experience-gallery-masonry" : ""}`}>
        {images.map((image, index) => (
          <button type="button" key={image.src} aria-label={`Enlarge: ${image.alt}`} onClick={() => {
            setActive(index);
            dialog.current?.showModal();
          }}>
            <img src={image.src} alt={image.alt} loading="lazy" decoding="async" width={300} height={300} />
          </button>
        ))}
      </div>
      <dialog className="experience-lightbox" ref={dialog} aria-label={label} onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }} onKeyDown={(event) => {
        if (event.key === "ArrowLeft") { event.preventDefault(); change(-1); }
        if (event.key === "ArrowRight") { event.preventDefault(); change(1); }
      }}>
        <div className="experience-lightbox-content">
          <button type="button" className="experience-lightbox-close" onClick={() => dialog.current?.close()} autoFocus>Close</button>
          <figure>
            <img src={images[active].src} alt={images[active].alt} />
            <figcaption aria-live="polite">{images[active].alt} · {active + 1} / {images.length}</figcaption>
          </figure>
          <div className="experience-lightbox-controls">
            <button type="button" onClick={() => change(-1)}>Previous photo</button>
            <button type="button" onClick={() => change(1)}>Next photo</button>
          </div>
        </div>
      </dialog>
    </>
  );
}
