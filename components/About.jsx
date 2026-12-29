import Timeline from "./Timeline";
import ToolGrid from "./ToolGrid";
import Reveal from "./Reveal";

const TOOLS = [
  { name: "Adobe Creative Suites", icon: "creative-cloud", mark: "CC" },
  { name: "Adobe Photoshop", icon: "photoshop", mark: "Ps" },
  { name: "Adobe Illustrator", icon: "illustrator", mark: "Ai" },
  { name: "Adobe After Effects", icon: "after-effects", mark: "Ae" },
  { name: "Adobe Premiere Pro", icon: "premiere", mark: "Pr" },
  { name: "Adobe XD", icon: "xd", mark: "Xd" },
  { name: "Adobe Lightroom", icon: "lightroom", mark: "Lr" },
  { name: "Figma", icon: "figma" },
  { name: "FigJam", icon: "figjam", mark: "Fj" },
  { name: "Canva", icon: "canva", mark: "C" },
  { name: "Framer", icon: "framer" },
  { name: "ChatGPT", icon: "chat" },
  { name: "Adobe Firefly", icon: "firefly", mark: "Fi" },,
//{ name: "Claude", icon: "claude" },
  { name: "Gemini", icon: "gemini" },
  { name: "Notion", icon: "notion", mark: "N" },
  { name: "Slack", icon: "slack" },

];

const DESIGN_SKILLS = [
  { name: "Social Media Design", icon: "social" },
  { name: "Layout", icon: "uiux" },
  { name: "Logo Design", icon: "logo" },
  { name: "Brand Identity", icon: "brand" },
  { name: "Visual Design", icon: "visual" },
  { name: "Marketing Design", icon: "marketing" },
  { name: "Typography", icon: "type" },
  { name: "Color Theory", icon: "color" },
  { name: "Thumbnail Design", icon: "thumbnail" },
  { name: "Web & Mobile Design", icon: "web" },
  { name: "UI & UX Design", icon: "uiux" },
  { name: "Ads", icon: "ads" },
];

const EXPERIENCE = [
    {
    duration: "12/2025 — Present",
    title: "Social Media Graphic Designer",
    employmentType: "Part-Time",
    subtitle: "The Studio Collective",
    description:
      "Create social media graphics, reels, and digital ad creatives for multiple brands, ensuring visual consistency and alignment with each brand’s identity and marketing goals.",
    skills: ["Social Media Design", "Reel Design", "Ad Creative"],
  },
  {
    duration: "02/2019 — 12/2026",
    title: "Graphic Designer",
    employmentType: "Freelance",
    subtitle: "CKT Software Development",
    description:
      "Web and mobile design, marketing ads design, and Figma prototyping for a software and app development company.",
    skills: ["UI Design", "Figma Prototyping", "Marketing Design"],
  },
  {
    duration: "11/2024 — 06/2025",
    title: "Creative Marketing Designer",
    employmentType: "Part-Time",
    subtitle: "Math Planets & Beyond",
    description:
      "Thumbnail design and social media ads for an ed-tech platform building games and lessons for students.",
    skills: ["Social Media Design", "Thumbnail Design", "Ad Creative"],
  },
  {
    duration: "03/2024 — 09/2024",
    title: "Multimedia Artist",
    employmentType: "Project-Based",
    subtitle: "PCI Tech Center",
    description:
      "Figma prototyping and gamified course UI design for an immersive learning experience provider.",
    skills: ["UI/UX Design", "Figma Prototyping", "Course Design"],
  },
  {
    duration: "12/2020 — 03/2021",
    title: "Freelance Graphic Designer",
    employmentType: "Part-Time",
    subtitle: "Barrio.ph",
    description:
      "Web and mobile design, icon design, and web ad banners for an IT company building tailor-fit government and enterprise apps.",
    skills: ["UI Design", "Icon Design", "Web Banners"],
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-24 md:py-32 max-w-container mx-auto px-6 md:px-10"
    >
      <Reveal>
        <h2 className="font-display font-extrabold text-3xl md:text-4xl tracking-tight">
          About Me
        </h2>
        <p className="mt-3 text-muted max-w-4xl leading-relaxed">
          I&apos;m a graphic designer creating purposeful visual experiences across branding, social media, and digital design. My work combines clean aesthetics, clear communication, and thoughtful design.
        </p>
      </Reveal>

      <div className="mt-16 grid lg:grid-cols-[1.15fr_0.85fr] gap-16 xl:gap-20 items-start">
        <Reveal delay={100}>
          <div className="flex items-end justify-between gap-6 mb-7">
            <h3 className="font-display font-bold text-xl">Work Experience</h3>
          
          </div>
          <Timeline items={EXPERIENCE} />
        </Reveal>

        <Reveal delay={140}>
          <div className="lg:sticky lg:top-28">
            <h3 className="font-display font-bold text-xl mb-7">Skills</h3>
            <div className="space-y-12">
              <div>
                <h4 className="text-xs font-semibold text-muted uppercase tracking-[0.14em] mb-5">
                  Software &amp; Tools
                </h4>
                <ToolGrid tools={TOOLS} />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-muted uppercase tracking-[0.14em] mb-5">
                  Design Skills
                </h4>
                <ToolGrid tools={DESIGN_SKILLS} showIcons={false} />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
