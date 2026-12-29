import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProjectBySlug } from "@/data/projects";
import ArtworkGallery from "@/components/ArtworkGallery";
import ProjectMedia from "@/components/ProjectMedia";
import ProjectSlider from "@/components/ProjectSlider";
import ReelSlider from "@/components/ReelSlider";
import Reveal from "@/components/Reveal";
import { SoftwareIcon } from "@/components/ToolGrid";
import CategoryCaseStudy, { isSpecialCaseStudy } from "@/components/CategoryCaseStudy";
import { assetUrl, siteUrl } from "@/lib/site";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }) {
  const project = getProjectBySlug(params.slug);
  if (!project) return {};

  const title = `${project.title} — Renato Roldan Jr`;
  const url = siteUrl(`/works/${project.slug}/`);
  const cover = project.cover || project.image;
  const image = cover && url ? new URL(assetUrl(cover), url).href : undefined;

  return {
    title,
    description: project.description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: project.description,
      url,
      siteName: "Renato Roldan Jr",
      type: "website",
      images: image ? [{ url: image, alt: project.title }] : undefined,
    },
  };
}

export default function ProjectPage({ params }) {
  const project = getProjectBySlug(params.slug);
  if (!project) notFound();

  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  if (isSpecialCaseStudy(project)) {
    return <CategoryCaseStudy project={project} next={next} />;
  }

  const cover = project.cover || project.image;

  if (project.category === "Thumbnail Design") {
    return <ThumbnailCaseStudy project={project} next={next} />;
  }

  if (project.category === "Icon Design") {
    const designs = [...new Set(
      (project.gallery || []).filter((src) => src && src !== project.image && src !== cover),
    )];

    return (
      <article className="pt-28 md:pt-32">
        <ProjectHeader project={project} showDetails={false}>
          <SelectedDesigns
            designs={designs}
            title={project.title}
            tone={project.tone}
            showFullArtwork
            aspectRatio={null}
          />
        </ProjectHeader>
        <NextProject next={next} />
      </article>
    );
  }

  const isLogoBrandingProject = project.category === "Logo & Branding";
  const isAmazonProject = project.category === "Amazon Design";
  const isChurchPosterProject = project.slug === "church";
  const hasSupportingGallery = !isLogoBrandingProject && !isAmazonProject;
  const hasSocialApplications = hasSupportingGallery && !isChurchPosterProject;
  const gallery = project.gallery?.length
    ? project.gallery
    : Array(8).fill(undefined);
  const selectedDesigns = (project.selectedDesigns || gallery.filter((src) => src !== cover)).slice(0, isChurchPosterProject ? 12 : 6);
  const logoMockups = isLogoBrandingProject
    ? (project.logoMockups || []).filter(Boolean)
    : [];
  const socialMediaApplications = hasSocialApplications && project.socialMediaApplications?.length
    ? project.socialMediaApplications.map((item, itemIndex) =>
        typeof item === "string"
          ? {
              label: `Application ${itemIndex + 1}`,
              image: item,
              type: "feed",
            }
          : {
              ...item,
              label: item.label || `Application ${itemIndex + 1}`,
            }
      )
    : hasSocialApplications
      ? [
          { label: "Instagram Feed", image: selectedDesigns[2] || selectedDesigns[0], type: "feed" },
          { label: "Mobile Post", image: selectedDesigns[4] || selectedDesigns[1], type: "mobile" },
          { label: "Instagram Story", image: selectedDesigns[5] || selectedDesigns[2], type: "story" },
        ]
      : [];
  const usedSources = new Set([
    cover,
    ...selectedDesigns,
    ...logoMockups,
    ...socialMediaApplications.map((item) => item.image),
  ]);
  const moreDesigns = hasSupportingGallery
    ? (
        project.moreDesigns || gallery.filter((src) => !usedSources.has(src))
      ).slice(0, 12)
    : [];
  const overview = usableCopy(project.overview, project.description);
  const objective = usableCopy(project.objective, project.description);
  const responsibilities = project.responsibilities?.length
    ? project.responsibilities
    : project.role?.split(",").map((item) => item.trim()).filter(Boolean) || [];
  const goals = project.goals?.length ? project.goals : defaultGoals;
  const visualDirection = project.visualDirection || {
    typography: "A clear, project-specific type system",
    colors: [],
    styles: [project.category, "Clear", "Consistent"],
  };
  const tools = Array.isArray(project.tools)
    ? project.tools.filter((tool) => typeof tool === "string" && tool.trim())
    : [];
  const designNotes = project.designNotes?.length
    ? project.designNotes
    : [
        {
          title: "Design Approach",
          image: selectedDesigns[1] || selectedDesigns[0],
          description:
            "The visual direction prioritizes clear hierarchy, consistent spacing, and a focused composition so the core message remains easy to understand.",
        },
      ];
  const showReelsSection = !isChurchPosterProject && project.category === "Social Media Design";
  const showLogoBreakdown = !isChurchPosterProject && (!isLogoBrandingProject || !project.hideLogoBreakdown);
  const projectReels = (project.reels || [])
    .map((reel, reelIndex) =>
      typeof reel === "string"
        ? { title: `Reel ${reelIndex + 1}`, video: reel }
        : reel,
    )
    .filter((reel) => reel?.video?.trim());
  const selectedDesignsNumber = isChurchPosterProject ? "02" : showLogoBreakdown ? "06" : "05";
  const socialApplicationNumber = showReelsSection
    ? "08"
    : showLogoBreakdown
      ? "07"
      : "06";
  const moreDesignsNumber = isChurchPosterProject ? "03" : showReelsSection ? "09" : "08";

  return (
    <article className="pt-28 md:pt-32">
      {/* Project cover */}
      <ProjectHeader project={project}>
        <Reveal delay={100} variant="media">
          <div className="mt-10 rounded-[16px] overflow-hidden bg-haze">
            <ProjectMedia
              src={cover}
              alt={`${project.title} project cover`}
              tone={project.tone}
              priority
              fit="cover"
              sizes="100vw"
              className="aspect-[820/312] w-full overflow-hidden"
            />
          </div>
        </Reveal>
      </ProjectHeader>

      {/* 01 — Overview */}
      <CaseStudySection number="01" title="Project Overview">
        <Reveal>
          <BodyCopy className="max-w-3xl">{overview}</BodyCopy>
        </Reveal>
      </CaseStudySection>

      {!isChurchPosterProject && (
        <>
          {/* 02 — Role */}
          <CaseStudySection number="02" title="My Role">
            <Reveal>
              <div className="grid lg:grid-cols-2 gap-10 lg:gap-14">
                <div>
                  <MetaLabel>My Role</MetaLabel>
                  <p className="mt-3 font-display font-bold text-base">
                    {project.role || "Designer"}
                  </p>
                  <BodyCopy className="mt-5">
                    {project.roleDescription ||
                      `I developed the ${project.category.toLowerCase()} direction and carried it consistently across the final deliverables.`}
                  </BodyCopy>
                </div>
                <div>
                  <MetaLabel>Responsibilities</MetaLabel>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {responsibilities.map((item) => (
                      <Tag key={item}>{item}</Tag>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </CaseStudySection>

          {/* 03 — Objective */}
          <CaseStudySection number="03" title="The Objective">
            <Reveal>
              <BodyCopy className="max-w-3xl">{objective}</BodyCopy>
              <div className="mt-10 grid sm:grid-cols-3 gap-8">
                {goals.map((goal, goalIndex) => (
                  <div key={goal.title}>
                    <span className="text-xs text-muted tabular-nums">
                      {String(goalIndex + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-4 font-display font-bold text-base">{goal.title}</h3>
                    <BodyCopy className="mt-2">{goal.description}</BodyCopy>
                  </div>
                ))}
              </div>
            </Reveal>
          </CaseStudySection>

          {/* 04 — Visual direction */}
          <CaseStudySection number="04" title="Visual Direction">
            <Reveal>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                <div>
                  <MetaLabel>Typography</MetaLabel>
                  <p className="mt-4 font-display font-extrabold text-5xl">Aa</p>
                  {Array.isArray(visualDirection.typography) ? (
                    <div className="mt-4 space-y-3">
                      {visualDirection.typography.map((font) => (
                        <div key={font.name}>
                          <p className="font-display font-bold text-base text-ink">
                            {font.name}
                          </p>
                          <p className="mt-0.5 text-[10px] font-semibold text-muted uppercase tracking-[0.12em]">
                            {font.usage}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <BodyCopy className="mt-3">
                      {visualDirection.typography}
                    </BodyCopy>
                  )}
                </div>

                <div>
                  <MetaLabel>Colors</MetaLabel>
                  {visualDirection.colors.length ? (
                    <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-5">
                      {visualDirection.colors.map((color) => (
                        <div key={color.name}>
                          <span
                            className="block h-12 w-full rounded-card border border-line"
                            style={{ backgroundColor: color.value }}
                            aria-hidden="true"
                          />
                          <div className="mt-2 flex items-center justify-between gap-2">
                            <span className="text-xs font-medium text-ink">{color.name}</span>
                            <span className="text-[10px] text-muted uppercase">{color.value}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <BodyCopy className="mt-4">
                      Palette developed specifically for the project.
                    </BodyCopy>
                  )}
                </div>

                <div>
                  <MetaLabel>Visual Style</MetaLabel>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {visualDirection.styles.map((style) => (
                      <Tag key={style}>{style}</Tag>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-10 border-t border-line pt-8">
                <MetaLabel>Tools Used</MetaLabel>
                <ToolList tools={tools} />
              </div>
            </Reveal>
          </CaseStudySection>
        </>
      )}

      {/* 05 — Logo breakdown / Design decisions */}
      {showLogoBreakdown && (
        <CaseStudySection
          number="05"
          title={isLogoBrandingProject ? "Logo Breakdown" : "Design Decision"}
          media={isLogoBrandingProject ? (
            <Reveal variant="media">
              <div className="mt-10 rounded-[16px] overflow-hidden bg-haze">
                <ProjectMedia
                  src={project.logoBreakdownImage || cover}
                  alt={`${project.title} logo breakdown`}
                  tone={project.tone}
                  fit="cover"
                  sizes="100vw"
                  className="aspect-[820/312] w-full overflow-hidden"
                />
              </div>
            </Reveal>
          ) : null}
        >
          {!isLogoBrandingProject && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {designNotes.slice(0, 3).map((note, noteIndex) => (
                <Reveal key={note.title} delay={noteIndex * 60} variant="project">
                  <div>
                    <span className="text-xs text-muted tabular-nums">
                      {String(noteIndex + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-5 font-display font-bold text-lg leading-tight">
                      {note.title}
                    </h3>
                    <BodyCopy className="mt-3">
                      {note.description}
                    </BodyCopy>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </CaseStudySection>
      )}

      {isAmazonProject ? (
        <>
          <AmazonArtworkSection
            number="06"
            title="Listing Images"
            description={project.listingDescription}
            artworks={project.listingImages}
            emptyMessage="Listing images will appear here when available."
          />
          <AmazonArtworkSection
            number="07"
            title="A+ Content"
            artworks={project.aPlusContent}
            emptyMessage="A+ content will appear here when available."
            fullWidth
          />
        </>
      ) : (
        <section className="max-w-container mx-auto px-6 md:px-10 mt-20 md:mt-24">
          <div className="border-t border-line pt-9">
            <Reveal>
              <SectionHeading
                number={selectedDesignsNumber}
                title={
                  isLogoBrandingProject
                    ? "Logo Designs & Variations"
                    : "Selected Design"
                }
              />
              {!isLogoBrandingProject && (
                <BodyCopy className="mt-5 max-w-2xl">
                  A focused selection of the strongest work, presented in a balanced grid for a clear and consistent viewing experience.
                </BodyCopy>
              )}
            </Reveal>

            <SelectedDesigns
              designs={selectedDesigns}
              title={project.title}
              tone={project.tone}
            />
          </div>
        </section>
      )}

      {/* 07 — Reels / Video Motion (Social Media Design projects only) */}
      {showReelsSection && (
        <section className="max-w-container mx-auto px-6 md:px-10 mt-20 md:mt-24">
          <div className="border-t border-line pt-9">
            <Reveal>
              <SectionHeading number="07" title="Reels / Video Motion" />
            </Reveal>

            {projectReels.length > 0 ? (
              <Reveal variant="media" className="mt-8">
                <ReelSlider reels={projectReels} projectTitle={project.title} />
              </Reveal>
            ) : (
              <Reveal className="mt-8">
                <div className="flex min-h-40 items-center justify-center rounded-card border border-line bg-haze px-6 py-10 text-center">
                  <div>
                    <p className="font-display text-sm font-bold text-ink">
                      No reel/video in this category yet.
                    </p>
                    <BodyCopy className="mt-2">
                      New video and motion work will appear here when available.
                    </BodyCopy>
                  </div>
                </div>
              </Reveal>
            )}
          </div>
        </section>
      )}

      {/* Social media application */}
      {(isLogoBrandingProject || hasSocialApplications) && (
        <section className="max-w-container mx-auto px-6 md:px-10 mt-20 md:mt-24">
          <div className="border-t border-line pt-9">
            <Reveal>
              <SectionHeading
                number={socialApplicationNumber}
                title={
                  isLogoBrandingProject
                    ? "Logo Mockups"
                    : "Social Media Application"
                }
              />
            </Reveal>
            {isLogoBrandingProject ? (
              logoMockups.length > 0 ? (
                <Reveal variant="media" className="mt-8">
                  <ProjectSlider
                    designs={logoMockups}
                    title={project.title}
                    tone={project.tone}
                    columns={3}
                    itemLabel="logo mockup"
                  />
                </Reveal>
              ) : (
                <Reveal className="mt-8">
                  <EmptyMediaState message="No logo mockups added yet." />
                </Reveal>
              )
            ) : (
              <Reveal variant="media" className="mt-8">
                <ContextMockups
                  title={project.title}
                  applications={socialMediaApplications}
                  tone={project.tone}
                />
              </Reveal>
            )}
          </div>
        </section>
      )}

      {/* Supporting gallery */}
      {moreDesigns.length > 0 && (
        <section className="max-w-container mx-auto px-6 md:px-10 mt-20 md:mt-24">
          <div className="border-t border-line pt-9">
            <Reveal>
              <SectionHeading number={moreDesignsNumber} title="More From the Project" />
            </Reveal>
            <Reveal variant="media" className="mt-8">
              <ProjectSlider designs={moreDesigns} title={project.title} tone={project.tone} />
            </Reveal>
          </div>
        </section>
      )}
      <NextProject next={next} />

    </article>
  );
}

function ThumbnailCaseStudy({ project, next }) {
  const details = project.caseStudy || {};
  const gallery = project.gallery?.length ? project.gallery : [project.image];
  const tests = project.thumbnailTests || [];
  const principles = details.principles || [
    ["The hook", "One idea that can be understood before the title is read."],
    ["The focal point", "A clear subject with enough scale to survive a small feed preview."],
    ["The contrast", "Color, light, and type establish an immediate viewing order."],
  ];
  const takeaways = details.takeaways || ["Readable at feed size", "Focused on one promise", "Structured for useful iteration"];

  return (
    <article className="pt-28 md:pt-32">
      <ProjectHeader project={project}>
        <Reveal delay={100} variant="media">
          <ProjectMedia
            src={project.cover || project.image}
            alt={`${project.title} project cover`}
            tone={project.tone}
            priority
            fit="cover"
            sizes="100vw"
            className="mt-10 aspect-[820/312] w-full overflow-hidden rounded-[16px] bg-haze"
          />
        </Reveal>
      </ProjectHeader>

      <CaseStudySection number="01" title="Creative Strategy">
        <Reveal>
          <BodyCopy className="max-w-3xl">{details.challenge || project.overview}</BodyCopy>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {principles.map(([title, copy], index) => (
              <div key={title}>
                <span className="text-xs text-muted tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 font-display text-base font-bold">{title}</h3>
                <BodyCopy className="mt-2">{copy}</BodyCopy>
              </div>
            ))}
          </div>
          <div className="mt-10 grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
            <div>
              <MetaLabel>My Role</MetaLabel>
              <p className="mt-3 font-display text-base font-bold">{project.role || "Designer"}</p>
            </div>
            <div>
              <MetaLabel>Tools Used</MetaLabel>
              <ToolList tools={project.tools || []} />
            </div>
          </div>
        </Reveal>
      </CaseStudySection>

      <section className="max-w-container mx-auto px-6 md:px-10 mt-20 md:mt-24">
        <div className="border-t border-line pt-9">
          <Reveal>
            <SectionHeading number="02" title="Selected Concepts" />
          </Reveal>
          {tests.map((test) => (
            <div key={test.title} className="mt-10 border-b border-line pb-10">
              <Reveal>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-display text-lg font-bold">{test.title}</h3>
                  <Tag>{test.variants.length > 2 ? "A/B/C Testing" : "A/B Testing"}</Tag>
                </div>
              </Reveal>
              <div className={`mt-6 grid gap-6 sm:grid-cols-2 ${test.variants.length > 2 ? "lg:grid-cols-3" : ""}`}>
                {test.variants.map((src, index) => (
                  <Reveal key={src} delay={index * 60} variant="project">
                    <figure>
                      <figcaption className="mb-3">
                        <MetaLabel>Variant {String.fromCharCode(65 + index)}</MetaLabel>
                      </figcaption>
                      <ProjectMedia
                        src={src}
                        alt={`${test.title} thumbnail variant ${String.fromCharCode(65 + index)}`}
                        tone={project.tone + index}
                        fit="contain"
                        sizes={test.variants.length > 2 ? "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" : "(min-width: 640px) 50vw, 100vw"}
                        className="aspect-video overflow-hidden rounded-card bg-haze"
                      />
                    </figure>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
          {tests.length === 0 && (
            <SelectedDesigns
              designs={gallery}
              title={project.title}
              tone={project.tone}
              showFullArtwork
              aspectRatio="aspect-video"
            />
          )}
        </div>
      </section>

      <CaseStudySection number="03" title="Outcome">
        <Reveal>
          <BodyCopy className="max-w-3xl">{details.outcome || project.outcome}</BodyCopy>
          <div className="mt-5 flex flex-wrap gap-2">
            {takeaways.map((point) => <Tag key={point}>{point}</Tag>)}
          </div>
        </Reveal>
      </CaseStudySection>

      <NextProject next={next} />
    </article>
  );
}

function ProjectHeader({ project, showDetails = true, children }) {
  return (
    <section className="max-w-container mx-auto px-6 md:px-10">
      <Reveal>
        <a
          href={`${assetUrl("/")}#works`}
          className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink transition-colors"
        >
          <span aria-hidden="true">←</span>
          Back to Works
        </a>

        <div className="relative mt-10 overflow-hidden border-y border-line py-10 md:py-12">
          <MonochromeShapes />
          <div className="relative z-10">
            {showDetails && (
              <dl className="flex flex-wrap items-start gap-8 md:gap-12">
                <div>
                  <dt className="text-[10px] font-semibold text-muted uppercase tracking-[0.14em]">
                    Category
                  </dt>
                  <dd className="mt-1 text-xs font-medium text-ink uppercase tracking-wide">
                    {project.category}
                  </dd>
                </div>
              </dl>
            )}

            <h1 className={`${showDetails ? "mt-7 " : ""}font-display font-extrabold text-4xl sm:text-5xl md:text-7xl tracking-tight leading-none`}>
              {project.title}
            </h1>

            {showDetails && <BodyCopy className="mt-7 max-w-2xl">{project.description}</BodyCopy>}
          </div>
        </div>
      </Reveal>
      {children}
    </section>
  );
}

function NextProject({ next }) {
  return (
    <section className="mt-20 bg-ink text-paper md:mt-24">
      <div className="max-w-container mx-auto px-6 py-12 md:px-10 md:py-16">
        <Reveal>
          <Link
            href={`/works/${next.slug}`}
            className="group flex items-center justify-between gap-6"
          >
            <div>
              <p className="text-xs uppercase tracking-wide text-paper/45">
                Next Project
              </p>
              <p className="mt-2 font-display text-2xl font-bold md:text-3xl">
                {next.title}
              </p>
            </div>
            <span
              className="text-3xl transition-transform duration-300 group-hover:translate-x-2"
              aria-hidden="true"
            >
              →
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function MonochromeShapes() {
  return (
    <div className="pointer-events-none absolute inset-0 hidden overflow-hidden md:block" aria-hidden="true">
      <span className="absolute -right-8 -top-16 h-48 w-48 rounded-full border border-ink/10" />
      <span className="absolute right-24 top-7 h-16 w-16 rotate-12 rounded-card bg-ink/[0.04]" />
      <span className="absolute right-4 bottom-8 h-3 w-3 rounded-full bg-ink" />
      <span className="absolute right-44 bottom-3 h-px w-28 rotate-[-24deg] bg-ink/[0.15]" />
    </div>
  );
}

function CaseStudySection({ number, title, children, media }) {
  return (
    <section className="max-w-container mx-auto px-6 md:px-10 mt-20 md:mt-24">
      <div className="border-t border-line pt-9 grid md:grid-cols-[0.28fr_0.72fr] gap-8 md:gap-14">
        <Reveal>
          <SectionHeading number={number} title={title} />
        </Reveal>
        <div>{children}</div>
      </div>
      {media}
    </section>
  );
}

function SectionHeading({ number, title }) {
  return (
    <div className="flex items-center gap-2 text-[10px] font-semibold text-muted uppercase tracking-[0.14em]">
      <span className="tabular-nums">
        {number}
      </span>
      <span aria-hidden="true">—</span>
      <h2 className="text-[10px] font-semibold uppercase tracking-[0.14em]">
        {title}
      </h2>
    </div>
  );
}

function MetaLabel({ children }) {
  return (
    <p className="text-xs font-semibold text-muted uppercase tracking-[0.14em]">
      {children}
    </p>
  );
}

function BodyCopy({ children, className = "" }) {
  return (
    <p className={`text-sm md:text-base text-muted leading-relaxed ${className}`}>
      {children}
    </p>
  );
}

function Tag({ children }) {
  return (
    <span className="px-3 py-1.5 rounded-pill bg-haze border border-line text-xs text-ink">
      {children}
    </span>
  );
}

function ToolList({ tools }) {
  if (!tools.length) {
    return <BodyCopy className="mt-4">No tools listed.</BodyCopy>;
  }

  return (
    <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tools used for this project">
      {tools.map((tool, toolIndex) => (
        <li
          key={`${tool}-${toolIndex}`}
          className="inline-flex items-center gap-2.5 rounded-pill border border-line bg-haze px-4 py-2.5 text-sm text-ink"
          title={tool}
        >
          <SoftwareIcon name={tool} />
          <span>{tool}</span>
        </li>
      ))}
    </ul>
  );
}

function SelectedDesigns({
  designs,
  title,
  tone,
  showFullArtwork = false,
  aspectRatio = showFullArtwork ? "aspect-square" : "aspect-[4/5]",
}) {
  return (
    <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {designs.map((src, imageIndex) => (
        <Reveal
          key={`${src || "selected"}-${imageIndex}`}
          delay={(imageIndex % 3) * 60}
          variant="project"
        >
          <ProjectMedia
            src={src}
            alt={`${title} selected design ${imageIndex + 1}`}
            tone={(tone + imageIndex) % 10}
            fill={Boolean(aspectRatio)}
            fit={showFullArtwork ? "contain" : "cover"}
            className={`rounded-card overflow-hidden ${aspectRatio || ""} ${showFullArtwork ? "bg-haze" : ""}`}
          />
        </Reveal>
      ))}
    </div>
  );
}

function AmazonArtworkSection({
  number,
  title,
  description,
  artworks = [],
  emptyMessage,
  fullWidth = false,
}) {
  return (
    <section className="max-w-container mx-auto px-6 md:px-10 mt-20 md:mt-24">
      <div className="border-t border-line pt-9">
        <Reveal>
          <SectionHeading number={number} title={title} />
          {description && <BodyCopy className="mt-5 max-w-2xl">{description}</BodyCopy>}
        </Reveal>

        {artworks.length > 0 ? (
          <ArtworkGallery artworks={artworks} fullWidth={fullWidth} />
        ) : (
          <Reveal className="mt-10">
            <EmptyMediaState message={emptyMessage} />
          </Reveal>
        )}
      </div>
    </section>
  );
}

function ContextMockups({ title, applications, tone }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {applications.slice(0, 3).map((application, applicationIndex) => (
        <div key={`${application.label}-${application.image || applicationIndex}`}>
          <MetaLabel>{application.label}</MetaLabel>
          <ProjectMedia
            src={application.image}
            alt={`${title} ${application.label}`}
            tone={(tone + applicationIndex) % 10}
            fill={false}
            className="mt-4 rounded-card border border-[#D6D6D6] overflow-hidden"
          />
        </div>
      ))}
    </div>
  );
}

function EmptyMediaState({ message }) {
  return (
    <div className="flex min-h-40 items-center justify-center rounded-card border border-line bg-haze px-6 py-10 text-center">
      <p className="font-display text-sm font-bold text-ink">{message}</p>
    </div>
  );
}

function usableCopy(value, fallback) {
  if (!value || value.startsWith("Replace this") || value.startsWith("Add the result")) {
    return fallback;
  }

  return value;
}

const defaultGoals = [
  {
    title: "Consistency",
    description: "Build a recognizable visual language across every deliverable.",
  },
  {
    title: "Clarity",
    description: "Communicate the main idea through focused hierarchy and composition.",
  },
  {
    title: "Impact",
    description: "Create a strong first impression while keeping the work purposeful.",
  },
];
