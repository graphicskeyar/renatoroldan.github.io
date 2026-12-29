"use client";

import { useRef, useState } from "react";
import ProjectMedia from "./ProjectMedia";

export default function ProjectSlider({
  designs,
  title,
  tone,
  columns = 4,
  itemLabel = "supporting design",
}) {
  const trackRef = useRef(null);
  const [progress, setProgress] = useState(0);

  function move(direction) {
    const track = trackRef.current;
    if (!track) return;

    track.scrollBy({
      left: direction * track.clientWidth * 0.8,
      behavior: "smooth",
    });
  }

  function updateProgress() {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    setProgress(maxScroll > 0 ? track.scrollLeft / maxScroll : 0);
  }

  return (
    <div>
      <div className="relative">
        <button
          type="button"
          onClick={() => move(-1)}
          className="group absolute left-2 sm:-left-5 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-paper/95 text-ink shadow-[0_12px_30px_-10px_rgba(17,17,17,0.35)] backdrop-blur-sm transition-[transform,background-color,color,border-color] duration-300 hover:-translate-y-[55%] hover:border-ink hover:bg-ink hover:text-paper"
          aria-label="Show previous project images"
        >
          <svg
            viewBox="0 0 20 20"
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5"
            fill="none"
            aria-hidden="true"
          >
            <path d="m12.5 4.5-5 5.5 5 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => move(1)}
          className="group absolute right-2 sm:-right-5 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-paper/95 text-ink shadow-[0_12px_30px_-10px_rgba(17,17,17,0.35)] backdrop-blur-sm transition-[transform,background-color,color,border-color] duration-300 hover:-translate-y-[55%] hover:border-ink hover:bg-ink hover:text-paper"
          aria-label="Show more project images"
        >
          <svg
            viewBox="0 0 20 20"
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
            fill="none"
            aria-hidden="true"
          >
            <path d="m7.5 4.5 5 5.5-5 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div
          ref={trackRef}
          onScroll={updateProgress}
          className="project-slider flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2"
        >
          {designs.map((src, imageIndex) => (
            <div
              key={`${src || "slider"}-${imageIndex}`}
              className={`w-[85%] shrink-0 snap-start sm:w-[calc(50%-0.75rem)] ${
                columns === 3
                  ? "lg:w-[calc(33.333%-1rem)]"
                  : "lg:w-[calc(25%-1.125rem)]"
              }`}
            >
              <ProjectMedia
                src={src}
                alt={`${title} ${itemLabel} ${imageIndex + 1}`}
                tone={(tone + imageIndex + 3) % 10}
                fit="cover"
                className="aspect-[4/5] rounded-card overflow-hidden"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-5 h-1 w-24 overflow-hidden rounded-pill bg-line" aria-hidden="true">
        <span
          className="block h-full w-1/4 rounded-pill bg-ink transition-transform duration-200"
          style={{ transform: `translateX(${progress * 300}%)` }}
        />
      </div>
    </div>
  );
}
