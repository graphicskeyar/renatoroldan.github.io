import { BsOpenai } from "react-icons/bs";

const SOFTWARE_ICON_CONFIG = {
  "Adobe Photoshop": { icon: "photoshop", mark: "Ps" },
  "Adobe Illustrator": { icon: "illustrator", mark: "Ai" },
  "Adobe Creative Suites": { icon: "creative-cloud", mark: "CC" },
  "Adobe After Effects": { icon: "after-effects", mark: "Ae" },
  "Adobe Premiere Pro": { icon: "premiere", mark: "Pr" },
  "Adobe XD": { icon: "xd", mark: "Xd" },
  "Adobe Lightroom": { icon: "lightroom", mark: "Lr" },
  "Adobe Firefly": { icon: "firefly", mark: "Fi" },
  Figma: { icon: "figma" },
  FigJam: { icon: "figjam", mark: "Fj" },
  Canva: { icon: "canva", mark: "C" },
  Framer: { icon: "framer" },
  ChatGPT: { icon: "chat" },
  Claude: { icon: "claude" },
  Gemini: { icon: "gemini" },
  Notion: { icon: "notion", mark: "N" },
  Slack: { icon: "slack" },
  Uxcel: { icon: "uxcel" },
};

export default function ToolGrid({ tools, showIcons = true }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tools.map((tool) => (
        <li
          key={tool.name}
          className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-pill bg-haze border border-line text-sm text-ink"
        >
          {showIcons && <ToolIcon icon={tool.icon} mark={tool.mark} />}
          <span>{tool.name}</span>
        </li>
      ))}
    </ul>
  );
}

export function SoftwareIcon({ name }) {
  const config = SOFTWARE_ICON_CONFIG[name];
  const fallbackMark = name
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2);

  return (
    <ToolIcon
      icon={config?.icon || "software"}
      mark={config?.mark || fallbackMark}
    />
  );
}

function ToolIcon({ icon, mark }) {
  if (icon === "photoshop") {
    return <AppBadge mark={mark} background="#001E36" color="#31A8FF" />;
  }

  if (icon === "illustrator") {
    return <AppBadge mark={mark} background="#330000" color="#FF9A00" />;
  }

  if (icon === "creative-cloud") {
    return <AppBadge mark={mark} background="#FA0F00" color="#FFFFFF" />;
  }

  if (icon === "after-effects") {
    return <AppBadge mark={mark} background="#00005B" color="#9999FF" />;
  }

  if (icon === "xd") {
    return <AppBadge mark={mark} background="#470137" color="#FF61F6" />;
  }

  if (icon === "lightroom") {
    return <AppBadge mark={mark} background="#001E36" color="#31A8FF" />;
  }
  if (icon === "firefly") {
    return <AppBadge mark={mark} background="#ff0000" color="#ffffff" />;
  }

  if (icon === "figma") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
        <path d="M5 4.5A3.5 3.5 0 0 1 8.5 1H12v7H8.5A3.5 3.5 0 0 1 5 4.5Z" fill="#F24E1E" />
        <path d="M12 1h3.5a3.5 3.5 0 1 1 0 7H12V1Z" fill="#FF7262" />
        <path d="M5 11.5A3.5 3.5 0 0 1 8.5 8H12v7H8.5A3.5 3.5 0 0 1 5 11.5Z" fill="#A259FF" />
        <circle cx="15.5" cy="11.5" r="3.5" fill="#1ABCFE" />
        <path d="M5 18.5A3.5 3.5 0 0 1 8.5 15H12v3.5a3.5 3.5 0 1 1-7 0Z" fill="#0ACF83" />
      </svg>
    );
  }

  if (icon === "figjam") {
    return <AppBadge mark={mark} background="#9747FF" color="#FFFFFF" />;
  }

  if (icon === "canva") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id="canva-logo" x1="2" y1="2" x2="22" y2="22">
            <stop stopColor="#00C4CC" />
            <stop offset="1" stopColor="#7D2AE8" />
          </linearGradient>
        </defs>
        <circle cx="12" cy="12" r="11" fill="url(#canva-logo)" />
        <text x="12" y="16" textAnchor="middle" fill="white" fontSize="12" fontWeight="700" fontStyle="italic">
          C
        </text>
      </svg>
    );
  }

  if (icon === "premiere") {
    return <AppBadge mark={mark} background="#00005B" color="#9999FF" />;
  }

  if (icon === "framer") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
        <path d="M4 2h16v7h-8l8 7h-8v6l-8-7h8L4 9V2Z" fill="#0055FF" />
      </svg>
    );
  }

  if (icon === "chat") {
    return <BsOpenai className="h-5 w-5 shrink-0 text-[#10A37F]" aria-hidden="true" />;
  }

  if (icon === "claude") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
        <path
          d="m12 1.5 1.65 6.3 4.25-4.9-1.9 6.2 6.2-1.9-4.9 4.25 6.3 1.65-6.3 1.65 4.9 4.25-6.2-1.9 1.9 6.2-4.25-4.9L12 22.5l-1.65-6.3-4.25 4.9L8 14.9l-6.2 1.9 4.9-4.25L.4 10.9l6.3-1.65L1.8 5l6.2 1.9-1.9-6.2 4.25 4.9L12 1.5Z"
          fill="#D97757"
        />
      </svg>
    );
  }

  if (icon === "gemini") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id="gemini-logo" x1="3" y1="21" x2="21" y2="3">
            <stop stopColor="#4E82EE" />
            <stop offset="1" stopColor="#D96570" />
          </linearGradient>
        </defs>
        <path d="M12 1.5C12.7 7.6 16.4 11.3 22.5 12 16.4 12.7 12.7 16.4 12 22.5 11.3 16.4 7.6 12.7 1.5 12 7.6 11.3 11.3 7.6 12 1.5Z" fill="url(#gemini-logo)" />
      </svg>
    );
  }

  if (icon === "notion") {
    return <AppBadge mark={mark} background="#000000" color="#FFFFFF" />;
  }

  if (icon === "slack") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
        <path d="M9.6 2.5a2.1 2.1 0 1 1 4.2 0v5.3H9.6V2.5Z" fill="#36C5F0" />
        <path d="M21.5 9.6a2.1 2.1 0 1 1 0 4.2h-5.3V9.6h5.3Z" fill="#2EB67D" />
        <path d="M14.4 21.5a2.1 2.1 0 1 1-4.2 0v-5.3h4.2v5.3Z" fill="#ECB22E" />
        <path d="M2.5 14.4a2.1 2.1 0 1 1 0-4.2h5.3v4.2H2.5Z" fill="#E01E5A" />
        <path d="M9.6 9.6h4.8v4.8H9.6Z" fill="#611F69" />
      </svg>
    );
  }

  if (icon === "uxcel") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
        <rect width="24" height="24" rx="5" fill="#17181B" />
        <path
          d="M6.5 6.5v5.9c0 3.25 2.1 5.1 5.5 5.1s5.5-1.85 5.5-5.1V6.5h-3v5.75c0 1.7-.85 2.55-2.5 2.55s-2.5-.85-2.5-2.55V6.5h-3Z"
          fill="#C6FF4A"
        />
      </svg>
    );
  }

  return <AppBadge mark={mark} background="#111111" color="#FFFFFF" />;
}

function AppBadge({ mark, background, color }) {
  return (
    <span
      className="h-5 w-5 shrink-0 rounded-[4px] flex items-center justify-center font-display text-[8px] font-extrabold tracking-tight"
      style={{ backgroundColor: background, color }}
      aria-hidden="true"
    >
      {mark}
    </span>
  );
}
