"use client";

import { useState } from "react";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";

const PAGE_SIZE = 9;

export default function Works({ projects, categories }) {
  const [active, setActive] = useState("All");
  const [expanded, setExpanded] = useState(false);

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  const visible = expanded ? filtered : filtered.slice(0, PAGE_SIZE);

  return (
    <section id="works" className="mt-4 py-24 md:mt-6 md:py-8 max-w-container mx-auto px-6 md:px-10">
      <Reveal>
        <h2 className="font-display font-extrabold text-3xl md:text-4xl tracking-tight">
          Works
        </h2>
        <p className="mt-3 text-muted">
         A showcase of designs that help brands communicate, connect, and stand out.
        </p>
      </Reveal>

      <Reveal delay={100}>
        <div className="mt-10 flex flex-wrap gap-2.5" role="group" aria-label="Filter projects by category">
          {categories.map((cat) => (
            <button
              key={cat}
              aria-pressed={active === cat}
              aria-controls="works-grid"
              onClick={() => {
                setActive(cat);
                if (cat !== active) setExpanded(false);
              }}
              className={`px-4 py-2 rounded-pill text-sm font-medium border transition-colors duration-300 ${
                active === cat
                  ? "bg-ink text-paper border-ink"
                  : "bg-paper text-ink border-line hover:border-ink"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </Reveal>

      <div id="works-grid" className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((project, i) => (
          <Reveal key={project.slug} delay={(i % 3) * 70} variant="project">
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 text-muted text-sm">
          No projects in this category yet — check back soon.
        </p>
      )}

      {filtered.length > PAGE_SIZE && (
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            aria-controls="works-grid"
            className="group inline-flex items-center gap-3 rounded-pill border border-ink bg-paper px-5 py-2.5 text-sm font-semibold text-ink transition-colors duration-300 hover:bg-ink hover:text-paper"
          >
            <span>{expanded ? "Show Less" : "See More"}</span>
            {!expanded && (
              <span className="text-xs font-medium text-muted transition-colors group-hover:text-paper/60">
                +{filtered.length - PAGE_SIZE}
              </span>
            )}
            <svg
              viewBox="0 0 20 20"
              className={`h-4 w-4 transition-transform duration-300 ${
                expanded ? "rotate-180" : "group-hover:translate-y-0.5"
              }`}
              fill="none"
              aria-hidden="true"
            >
              <path
                d="m5 7.5 5 5 5-5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      )}
    </section>
  );
}
