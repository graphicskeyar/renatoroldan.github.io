"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { assetUrl } from "@/lib/site";
import { usePathname } from "next/navigation";

const LINKS = [
  { label: "Home", href: `${assetUrl("/")}#home`, section: "home" },
  { label: "Works", href: `${assetUrl("/")}#works`, section: "works" },
  { label: "About", href: `${assetUrl("/")}#about`, section: "about" },
  { label: "Contact", href: `${assetUrl("/")}#contact`, section: "contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(
    pathname.startsWith("/works/") ? "works" : "home",
  );

  useEffect(() => {
    if (pathname.startsWith("/works/")) {
      setActiveSection("works");
      return undefined;
    }

    const updateActiveSection = () => {
      const readingLine = window.scrollY + window.innerHeight * 0.35;
      let currentSection = "home";

      LINKS.forEach(({ section }) => {
        const element = document.getElementById(section);

        if (element && element.offsetTop <= readingLine) {
          currentSection = section;
        }
      });

      const pageBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 4;

      setActiveSection(pageBottom ? "contact" : currentSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-paper">
      <div className="mx-auto max-w-container px-6 md:px-10">
        <div className="flex h-[76px] items-center justify-between">
          <a
            href={`${assetUrl("/")}#home`}
            onClick={() => setOpen(false)}
            className="group flex min-w-0 items-center gap-3.5"
            aria-label="Renato Roldan Jr. — Home"
          >
            <Image
              src={assetUrl("/images/renato-logo.webp")}
              alt=""
              width={31}
              height={32}
              priority
              className="h-8 w-auto shrink-0 object-contain transition-transform duration-300 group-hover:rotate-[-5deg]"
            />
            <span className="hidden h-7 w-px bg-line sm:block" aria-hidden="true" />
            <span className="hidden min-w-0 sm:block">
              <span className="block truncate font-display text-sm font-extrabold leading-tight tracking-tight text-ink">
                Renato Roldan Jr.
              </span>
              <span className="mt-0.5 block text-[9px] font-semibold uppercase tracking-[0.15em] text-muted">
                Graphic Designer
              </span>
            </span>
          </a>

          <nav
            className="hidden items-center gap-1 md:flex"
            aria-label="Primary navigation"
          >
            {LINKS.map((link) => {
              const isActive = activeSection === link.section;

              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setActiveSection(link.section)}
                  className={`flex items-center px-3 py-2.5 text-xs font-semibold transition-colors duration-300 ${
                    isActive ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            className={`flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-[8px] border transition-colors md:hidden ${
              open
                ? "border-ink bg-ink text-paper"
                : "border-line bg-paper text-ink hover:border-ink"
            }`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            <span
              className={`block h-px bg-current transition-all duration-300 ${
                open ? "w-5 translate-y-[3px] rotate-45" : "w-5"
              }`}
            />
            <span
              className={`block h-px bg-current transition-all duration-300 ${
                open ? "w-5 -translate-y-[3px] -rotate-45" : "w-3.5"
              }`}
            />
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={`overflow-hidden border-t bg-paper transition-[max-height,opacity,border-color] duration-300 md:hidden ${
          open
            ? "max-h-80 border-line opacity-100"
            : "pointer-events-none max-h-0 border-transparent opacity-0"
        }`}
      >
        <nav className="mx-auto max-w-container px-6 py-2" aria-label="Mobile navigation">
          {LINKS.map((link, index) => {
            const isActive = activeSection === link.section;

            return (
              <a
                key={link.href}
                href={link.href}
                tabIndex={open ? undefined : -1}
                aria-current={isActive ? "page" : undefined}
                onClick={() => {
                  setActiveSection(link.section);
                  setOpen(false);
                }}
                className={`group flex items-center justify-between border-b border-line py-4 transition-colors last:border-b-0 ${
                  isActive ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                <span className="text-sm font-semibold">
                  {link.label}
                </span>
                <span className="text-[10px] tabular-nums text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
