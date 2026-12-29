export default function Timeline({ items }) {
  return (
    <ol className="border-t border-ink">
      {items.map((item, i) => (
        <li
          key={i}
          className="grid sm:grid-cols-[140px_1fr] gap-3 sm:gap-8 py-7 border-b border-line"
        >
          <p className="text-xs font-medium text-muted uppercase tracking-wide pt-1 tabular-nums">
            {item.duration}
          </p>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="font-display font-bold text-base text-ink">
                {item.title}
              </h4>
              {item.employmentType && (
                <span className="px-2 py-0.5 rounded-pill border border-line bg-haze text-[10px] font-medium leading-none text-muted">
                  {item.employmentType}
                </span>
              )}
            </div>
            <p className="mt-1 text-sm text-muted">{item.subtitle}</p>
            {item.description && (
              <p className="mt-3 text-sm text-muted leading-relaxed max-w-lg">
                {item.description}
              </p>
            )}
            {item.skills?.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {item.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-pill bg-haze border border-line text-xs text-ink"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
