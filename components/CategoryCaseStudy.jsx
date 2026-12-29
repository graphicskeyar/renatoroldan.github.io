import Link from "next/link";
import { assetUrl } from "@/lib/site";
import ArtworkGallery from "./ArtworkGallery";
import ProjectMedia from "./ProjectMedia";
import Reveal from "./Reveal";
import { SoftwareIcon } from "./ToolGrid";

const CASE_STUDY_TYPES = {
  "UI/UX Design": "product",
};

export function isSpecialCaseStudy(project) {
  return Boolean(CASE_STUDY_TYPES[project.category]);
}

export default function CategoryCaseStudy({ project, next }) {
  const type = CASE_STUDY_TYPES[project.category];
  const gallery = project.gallery?.length ? project.gallery : [project.image];

  return (
    <article className="pt-28 md:pt-32">
      <CaseStudyHero project={project} type={type} />

      {type === "product" && <ProductStory project={project} gallery={gallery} />}

      <NextProject next={next} />
    </article>
  );
}

function CaseStudyHero({ project, type }) {
  const labels = {
    product: "Product journey",
  };

  return (
    <section className="mx-auto max-w-container px-6 md:px-10">
      <Reveal>
        <a
          href={`${assetUrl("/")}#works`}
          className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
        >
          <span aria-hidden="true">←</span>
          Back to Works
        </a>

        <div className="mt-10 border-y border-line py-10 md:py-14">
          <div className="grid items-end gap-10 lg:grid-cols-[1fr_0.42fr]">
            <div>
              <div className="flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                <span>{project.category}</span>
                <span aria-hidden="true">/</span>
                <span>{labels[type]}</span>
              </div>
              <h1 className="mt-6 max-w-4xl font-display text-4xl font-extrabold leading-[0.96] tracking-tight sm:text-5xl md:text-7xl">
                {project.title}
              </h1>
            </div>

            <p className="max-w-xl text-sm leading-relaxed text-muted md:text-base">
              {project.description}
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal delay={100} variant="media">
        <ProjectMedia
          src={project.cover || project.image}
          alt={`${project.title} cover`}
          tone={project.tone}
          priority
          fit="cover"
          sizes="100vw"
          className="mt-10 aspect-[16/8] overflow-hidden rounded-[16px] bg-haze md:aspect-[16/7]"
        />
      </Reveal>
    </section>
  );
}

function ProductStory({ project, gallery }) {
  const details = project.caseStudy || {};

  return (
    <>
      <SplitSection
        number="01"
        eyebrow="The brief"
        title={details.briefHeadline || "Starting with the user, not the screen"}
      >
        <div className="grid gap-8 sm:grid-cols-2">
          <CopyBlock label="Challenge" copy={details.challenge || project.overview} />
          <CopyBlock label="Audience" copy={details.audience || "People who need a clear, low-friction way to complete the product’s core task."} />
        </div>
        <ProjectFacts project={project} />
      </SplitSection>

      <FullSection number="02" eyebrow="Interface walkthrough" title="Key screens in context">
        <ArtworkGallery
          artworks={gallery.slice(1).map((image, index) => ({
            image,
            alt: `${project.title} interface screen ${index + 1}`,
          }))}
          fullWidth
        />
      </FullSection>
    </>
  );
}

function SplitSection({ number, eyebrow, title, children }) {
  return (
    <section className="mx-auto mt-20 max-w-container px-6 md:mt-24 md:px-10">
      <div className="grid gap-10 border-t border-line pt-9 md:grid-cols-[0.32fr_0.68fr] md:gap-14">
        <SectionTitle number={number} eyebrow={eyebrow} title={title} />
        <Reveal>{children}</Reveal>
      </div>
    </section>
  );
}

function FullSection({ number, eyebrow, title, children }) {
  return (
    <section className="mx-auto mt-20 max-w-container px-6 md:mt-24 md:px-10">
      <div className="border-t border-line pt-9">
        <SectionTitle number={number} eyebrow={eyebrow} title={title} />
        {children}
      </div>
    </section>
  );
}

function SectionTitle({ number, eyebrow, title }) {
  return (
    <Reveal>
      <div>
        <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
          <span className="tabular-nums">{number}</span>
          <span aria-hidden="true">—</span>
          <span>{eyebrow}</span>
        </div>
        <h2 className="mt-5 max-w-2xl font-display text-2xl font-bold leading-tight tracking-tight md:text-3xl">{title}</h2>
      </div>
    </Reveal>
  );
}

function CopyBlock({ label, copy }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{label}</p>
      <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">{copy}</p>
    </div>
  );
}

function ProjectFacts({ project }) {
  const role = project.role || "Designer";
  const tools = project.tools || [];

  return (
    <div className="mt-10 grid gap-8 border-t border-line pt-8 sm:grid-cols-[0.8fr_1.2fr]">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Role</p>
        <p className="mt-3 text-sm font-semibold leading-relaxed">{role}</p>
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Toolkit</p>
        <ul className="mt-3 flex flex-wrap gap-2" aria-label="Tools used">
          {tools.map((tool) => (
            <li key={tool} className="inline-flex items-center gap-2 rounded-pill border border-line bg-haze px-3 py-2 text-xs">
              <SoftwareIcon name={tool} />
              <span>{tool}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function NextProject({ next }) {
  return (
    <section className="mt-20 bg-haze md:mt-24">
      <div className="mx-auto max-w-container px-6 py-12 md:px-10 md:py-16">
        <Reveal>
          <Link href={`/works/${next.slug}`} className="group flex items-center justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-wide text-muted">Next project</p>
              <p className="mt-2 font-display text-2xl font-bold md:text-3xl">{next.title}</p>
            </div>
            <span className="text-3xl transition-transform duration-300 group-hover:translate-x-2" aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

