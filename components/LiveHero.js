export default function LiveHero() {
  return (
    <section className="relative flex min-h-[85svh] items-center justify-center overflow-hidden text-stone-200">

      {/* Background image */}
      <img
        src="/images/Livehero.jpg"
        alt="THE CRYPT live"
        className="absolute inset-0 h-full w-full object-cover object-center grayscale"
      />

      {/* Dark overlays */}
      <div className="absolute inset-0 bg-black/50" />

      <div className="absolute inset-0 bg-linear-to-t from-[#090807] via-black/20 to-black/50" />

      {/* red tint */}
      <div className="absolute inset-0 bg-[#3a0808]/20 mix-blend-multiply" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 text-center">

        {/* Top ornament */}
        <div className="mb-10 flex items-center justify-center gap-5">
          <div className="h-px w-12 bg-stone-500/50" />

          <span className="font-serif text-xs tracking-[0.5em] text-stone-400">
            MMXXVII
          </span>

          <div className="h-px w-12 bg-stone-500/50" />
        </div>

        {/* Eyebrow */}
        <p className="mb-7 text-[10px] uppercase tracking-[0.6em] text-stone-400 md:text-xs">
          The congregation awaits
        </p>

        {/* Main heading */}
        <h1 className="font-serif text-5xl uppercase leading-none tracking-[0.08em] text-stone-100 sm:text-7xl md:text-8xl lg:text-9xl">
          Live
          <span className="block italic text-stone-400">
            Rituals
          </span>
        </h1>

        {/* Divider */}
        <div className="mx-auto my-9 h-px w-16 bg-[#8b3933]/80" />

        {/* Description */}
        <p className="mx-auto max-w-md text-xs leading-7 tracking-[0.15em] text-stone-400 md:text-sm">
          Upcoming appearances, gatherings
          <br />
          and manifestations of THE CRYPT.
        </p>

        {/* Bottom label */}
        <div className="mt-12 flex items-center justify-center gap-4">
          <span className="text-[9px] uppercase tracking-[0.35em] text-stone-500">
            Slovakia
          </span>

          <span className="text-xs text-stone-600">✦</span>

          <span className="text-[9px] uppercase tracking-[0.35em] text-stone-500">
            & Beyond
          </span>
        </div>

      </div>

      {/* Scroll indicator */}
      <a
        href="#upcoming"
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-stone-500 transition-colors hover:text-stone-200"
      >
        <span className="text-[9px] uppercase tracking-[0.35em]">
          Discover
        </span>

        <div className="h-10 w-px bg-linear-to-b from-stone-500 to-transparent" />
      </a>

      {/* Side decoration */}
      <span className="absolute bottom-12 right-8 hidden font-serif text-[10px] tracking-[0.4em] text-stone-500 [writing-mode:vertical-rl] md:block">
        IN NOMINE TENEBRARUM
      </span>

    </section>
  );
}
