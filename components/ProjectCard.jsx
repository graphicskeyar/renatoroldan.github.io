import Link from "next/link";
import ProjectMedia from "./ProjectMedia";

export default function ProjectCard({ project }) {
  return (
    <Link
      href={`/works/${project.slug}`}
      prefetch={false}
      className="project-card group block rounded-card border border-line overflow-hidden transition-[transform,box-shadow,border-color] duration-500 ease-smooth hover:-translate-y-1 hover:border-[#D8D8D8] hover:shadow-[0_18px_40px_-16px_rgba(17,17,17,0.18)]"
    >
      <div className="relative h-56 overflow-hidden">
        <ProjectMedia
          src={project.image}
          alt=""
          tone={project.tone}
          sizes="(min-width: 1200px) 357px, (min-width: 1024px) calc((100vw - 128px) / 3), (min-width: 768px) calc((100vw - 104px) / 2), (min-width: 640px) calc((100vw - 72px) / 2), calc(100vw - 48px)"
          className="h-full w-full transition-transform duration-500 ease-smooth group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/50 transition-colors duration-300 flex items-center justify-center">
          <span className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 text-paper text-sm font-semibold tracking-wide uppercase">
            View Project
          </span>
        </div>
      </div>

      <div className="p-5">
        <p className="text-xs font-medium text-muted uppercase tracking-wide">
          {project.category}
        </p>
        <h3 className="mt-1.5 font-display font-bold text-lg text-ink">
          {project.title}
        </h3>
        <p className="mt-1.5 text-sm text-muted leading-relaxed">
          {project.description}
        </p>
      </div>
    </Link>
  );
}
