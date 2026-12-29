export default function AbstractIllustration() {
  return (
    <svg
      viewBox="0 0 520 520"
      className="hero-artwork w-full h-auto max-w-[460px] mx-auto"
      role="img"
      aria-label="Animated abstract composition of orbiting geometric forms"
    >
      <defs>
        <clipPath id="artwork-frame">
          <rect x="18" y="18" width="484" height="484" rx="30" />
        </clipPath>
      </defs>

      <rect
        x="18"
        y="18"
        width="484"
        height="484"
        rx="30"
        fill="#F7F7F7"
        stroke="#EAEAEA"
      />

      <g clipPath="url(#artwork-frame)">
        <g className="hero-artwork__grid" stroke="#E0E0E0" strokeWidth="1">
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={`h-${i}`} x1="18" y1={58 + i * 52} x2="502" y2={58 + i * 52} />
          ))}
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={`v-${i}`} x1={58 + i * 52} y1="18" x2={58 + i * 52} y2="502" />
          ))}
        </g>

        <g className="hero-artwork__orbit">
          <ellipse
            cx="260"
            cy="260"
            rx="190"
            ry="108"
            fill="none"
            stroke="#111111"
            strokeWidth="1.5"
          />
          <circle cx="450" cy="260" r="8" fill="#111111" />
        </g>

        <g className="hero-artwork__orbit hero-artwork__orbit--reverse">
          <ellipse
            cx="260"
            cy="260"
            rx="190"
            ry="108"
            fill="none"
            stroke="#111111"
            strokeWidth="1"
            strokeDasharray="5 8"
            transform="rotate(90 260 260)"
          />
          <rect x="252" y="62" width="16" height="16" fill="#FFFFFF" stroke="#111111" />
        </g>

        <circle
          className="hero-artwork__pulse"
          cx="260"
          cy="260"
          r="138"
          fill="none"
          stroke="#BDBDBD"
          strokeWidth="1"
        />

        <g className="hero-artwork__core">
          <rect
            x="174"
            y="174"
            width="172"
            height="172"
            rx="42"
            fill="#111111"
            transform="rotate(12 260 260)"
          />
          <circle cx="260" cy="260" r="51" fill="#FFFFFF" />
          <circle cx="260" cy="260" r="8" fill="#111111" />
          <line x1="260" y1="198" x2="260" y2="322" stroke="#111111" strokeWidth="1" />
          <line x1="198" y1="260" x2="322" y2="260" stroke="#111111" strokeWidth="1" />
        </g>

        <g className="hero-artwork__float" fill="#111111">
          <circle cx="103" cy="112" r="5" />
          <circle cx="418" cy="406" r="5" />
        </g>

        <g className="hero-artwork__scan" stroke="#111111" strokeWidth="1.5">
          <line x1="58" y1="36" x2="58" y2="54" />
          <line x1="49" y1="45" x2="67" y2="45" />
          <line x1="462" y1="466" x2="462" y2="484" />
          <line x1="453" y1="475" x2="471" y2="475" />
        </g>
      </g>
    </svg>
  );
}
