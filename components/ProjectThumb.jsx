// Generates a deterministic grayscale placeholder so every project card has
// a distinct thumbnail without needing real image assets yet. `tone` (0-9)
// just seeds the pattern — swap the <div> below for a real <Image> once you
// have final artwork, the surrounding markup stays the same.
export default function ProjectThumb({ tone = 5, className = "" }) {
  const shade = 96 - tone * 4; // keeps everything within a light gray range
  const lineShade = Math.max(shade - 30, 20);

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ backgroundColor: `hsl(0, 0%, ${shade}%)` }}
      aria-hidden="true"
    >
      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
        <defs>
          <pattern
            id={`p-${tone}`}
            width="26"
            height="26"
            patternUnits="userSpaceOnUse"
            patternTransform={`rotate(${(tone * 12) % 180})`}
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="26"
              stroke={`hsl(0, 0%, ${lineShade}%)`}
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#p-${tone})`} />
      </svg>
    </div>
  );
}
