"use client";

import { useEffect, useRef, useState } from "react";
import { assetUrl } from "@/lib/site";

export default function ReelSlider({ reels, projectTitle }) {
  const trackRef = useRef(null);
  const [slider, setSlider] = useState({
    progress: 0,
    thumbWidth: 100,
    canMoveBack: false,
    canMoveForward: false,
  });

  function updateSlider() {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = Math.max(track.scrollWidth - track.clientWidth, 0);
    const progress = maxScroll > 0 ? track.scrollLeft / maxScroll : 0;
    const thumbWidth = Math.min(
      100,
      Math.max(20, (track.clientWidth / track.scrollWidth) * 100),
    );

    setSlider({
      progress,
      thumbWidth,
      canMoveBack: track.scrollLeft > 4,
      canMoveForward: track.scrollLeft < maxScroll - 4,
    });
  }

  useEffect(() => {
    const frame = window.requestAnimationFrame(updateSlider);
    window.addEventListener("resize", updateSlider);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", updateSlider);
    };
  }, [reels.length]);

  useEffect(() => {
    const videos = trackRef.current.querySelectorAll("video");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) entry.target.pause();
      }
    });
    videos.forEach((video) => observer.observe(video));
    return () => observer.disconnect();
  }, [reels]);

  function move(direction) {
    const track = trackRef.current;
    if (!track) return;

    track.scrollBy({
      left: direction * track.clientWidth * 0.72,
      behavior: "smooth",
    });
  }

  const indicatorTravel = 100 - slider.thumbWidth;

  return (
    <div>
      <div className="relative">
        <button
          type="button"
          onClick={() => move(-1)}
          disabled={!slider.canMoveBack}
          className="group absolute left-2 top-[45%] z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-paper/95 text-ink shadow-[0_12px_30px_-10px_rgba(17,17,17,0.35)] transition-[transform,background-color,color,border-color,opacity] duration-300 hover:-translate-y-[55%] hover:border-ink hover:bg-ink hover:text-paper disabled:pointer-events-none disabled:opacity-30 sm:-left-5"
          aria-label="Show previous reels"
        >
          <Arrow direction="back" />
        </button>

        <button
          type="button"
          onClick={() => move(1)}
          disabled={!slider.canMoveForward}
          className="group absolute right-2 top-[45%] z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-paper/95 text-ink shadow-[0_12px_30px_-10px_rgba(17,17,17,0.35)] transition-[transform,background-color,color,border-color,opacity] duration-300 hover:-translate-y-[55%] hover:border-ink hover:bg-ink hover:text-paper disabled:pointer-events-none disabled:opacity-30 sm:-right-5"
          aria-label="Show more reels"
        >
          <Arrow direction="forward" />
        </button>

        <div
          ref={trackRef}
          onScroll={updateSlider}
          className="project-slider flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2"
        >
          {reels.map((reel, reelIndex) => (
            <article
              key={`${reel.video}-${reelIndex}`}
              className="w-[78%] shrink-0 snap-start sm:w-[45%] lg:w-[calc(33.333%-0.875rem)]"
            >
              <div className="mb-3 flex items-center justify-between gap-4">
                <h3 className="font-display text-sm font-bold text-ink">
                  {reel.title || `Reel ${reelIndex + 1}`}
                </h3>
                <span className="shrink-0 text-[10px] tabular-nums text-muted">
                  {String(reelIndex + 1).padStart(2, "0")}
                </span>
              </div>

              <video
                src={assetUrl(reel.video)}
                poster={assetUrl(reel.poster)}
                controls
                playsInline
                preload="none"
                className="aspect-[9/16] w-full rounded-card bg-ink object-cover"
                aria-label={`${projectTitle} ${reel.title || `reel ${reelIndex + 1}`}`}
              />
              {reel.description && (
                <p className="mt-3 text-xs leading-relaxed text-muted">
                  {reel.description}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>

      <div className="relative mx-auto mt-6 h-1 w-28 overflow-hidden rounded-pill bg-line" aria-hidden="true">
        <span
          className="absolute inset-y-0 left-0 rounded-pill bg-ink transition-[left,width] duration-200"
          style={{
            width: `${slider.thumbWidth}%`,
            left: `${slider.progress * indicatorTravel}%`,
          }}
        />
      </div>
    </div>
  );
}

function Arrow({ direction }) {
  const forward = direction === "forward";

  return (
    <svg
      viewBox="0 0 20 20"
      className={`h-4 w-4 transition-transform duration-300 ${
        forward ? "group-hover:translate-x-0.5" : "group-hover:-translate-x-0.5"
      }`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d={forward ? "m7.5 4.5 5 5.5-5 5.5" : "m12.5 4.5-5 5.5 5 5.5"}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
