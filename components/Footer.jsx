export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div
        className="pointer-events-none absolute -bottom-52 -right-28 h-96 w-96 rounded-full border border-paper/10 md:-bottom-72 md:h-[34rem] md:w-[34rem]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-container px-6 py-9 md:px-10 md:py-11">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-sm font-semibold tracking-tight text-paper">
            Renato Roldan Jr.
            <span className="mx-3 text-paper/25" aria-hidden="true">|</span>
            <span className="font-body font-normal text-paper/55">
              Graphic Designer
            </span>
          </p>
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-paper/50">
            Olongapo City · Philippines
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-paper/15 pt-5 text-[11px] text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Renato Roldan Jr.</p>
          <p>Branding · Social Media · UI/UX</p>
          <p>Designed &amp; developed by me.</p>
        </div>
      </div>
    </footer>
  );
}
