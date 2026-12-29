import Reveal from "./Reveal";

const SOCIALS = [
  {
    label: "Email",
    detail: "graphics.keyar@gmail.com",
    href: "mailto:graphics.keyar@gmail.com",
  },
  {
    label: "LinkedIn",
    detail: "/in/graphicskeyar",
    href: "https://www.linkedin.com/in/graphicskeyar/",
  },
  {
    label: "Behance",
    detail: "keyargraphicsdesign",
    href: "https://www.behance.net/keyargraphicsdesign",
  },
  {
    label: "Facebook",
    detail: "graphics.keyar",
    href: "https://www.facebook.com/graphics.keyar/",
  },
  {
    label: "Instagram",
    detail: "@keyar.psd",
    href: "https://www.instagram.com/keyar.psd/",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="pb-24 pt-12 md:pb-32 md:pt-16 max-w-container mx-auto px-6 md:px-10">
      <Reveal>
        <div>
          <div className="relative overflow-hidden rounded-[24px] bg-ink px-7 py-9 text-paper sm:px-10 sm:py-12 md:p-14">
            <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-paper/10" aria-hidden="true" />
            <div className="pointer-events-none absolute -right-4 top-24 h-20 w-20 rotate-12 rounded-card bg-paper/[0.04]" aria-hidden="true" />

            <div className="relative z-10 grid lg:grid-cols-[0.75fr_1.25fr] gap-12 lg:gap-20">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-paper/50">
                  Contact / Socials
                </p>
                <h2 className="mt-5 max-w-sm font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Find me elsewhere
                </h2>
                <p className="mt-5 max-w-sm text-sm leading-relaxed text-paper/60">
                  Follow my work, connect professionally, or reach me directly through these platforms.
                </p>
              </div>

              <div className="border-t border-paper/20">
                {SOCIALS.map((social, index) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.label !== "Email" ? "_blank" : undefined}
                    rel={social.label !== "Email" ? "noreferrer" : undefined}
                    className="group grid grid-cols-[32px_1fr_auto] items-center gap-4 border-b border-paper/15 py-5"
                  >
                    <span className="text-[10px] font-medium tabular-nums text-paper/35">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <span className="block font-display text-base font-bold text-paper">
                        {social.label}
                      </span>
                      <span className="mt-1 block text-xs text-paper/45">
                        {social.detail}
                      </span>
                    </span>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-paper/20 text-paper transition-[transform,background-color,color] duration-300 group-hover:-translate-y-0.5 group-hover:bg-paper group-hover:text-ink">
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-center">
            <a
              href="#home"
              aria-label="Back to top"
              className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
            >
              <span
                className="text-base leading-none transition-transform duration-300 group-hover:-translate-y-0.5"
                aria-hidden="true"
              >
                ↑
              </span>
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
