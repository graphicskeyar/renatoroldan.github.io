import Link from "next/link";
import { assetUrl } from "@/lib/site";
import AbstractIllustration from "./AbstractIllustration";

export default function Hero() {
  return (
    <section
      id="home"
      className="pt-40 pb-24 md:pt-48 md:pb-32 max-w-container mx-auto px-6 md:px-10"
    >
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="animate-fade-up" style={{ animationDelay: "80ms" }}>
          <p className="text-sm font-medium text-muted mb-6 tracking-wide uppercase">
            RENATO ROLDAN JR. | Graphic Designer
          </p>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl lg:text-[3.4rem] leading-[1.08] tracking-tight text-ink">
            Crafting Thoughtful Designs for Modern Brands.
          </h1>
          <p className="mt-6 text-base md:text-lg text-muted max-w-xl leading-relaxed">
            I transform ideas into visually compelling designs that balance creativity, strategy, and user experience across print and digital platforms.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/#works"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-card bg-ink text-paper text-sm font-semibold transition-transform duration-300 ease-smooth hover:-translate-y-0.5 hover:shadow-lg"
            >
              View My Works
            </Link>
            <a
              href={assetUrl("/Renato_Roldan_Jr_CV.pdf")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View CV (PDF, opens in a new tab)"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-card border border-ink text-ink text-sm font-semibold transition-colors duration-300 hover:bg-ink hover:text-paper"
            >
              View CV
            </a>
          </div>
        </div>

        <div
          className="animate-fade-in hidden sm:block"
          style={{ animationDelay: "260ms" }}
        >
          <AbstractIllustration />
        </div>
      </div>
    </section>
  );
}
