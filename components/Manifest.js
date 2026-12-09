
export default function Manifesto() {
  const principles = [
    {
      number: "01",
      title: "NO BOUNDARIES",
      text: "We do not follow paths. We create our own, beyond conventions and expectations.",
    },
    {
      number: "02",
      title: "PURE EXPRESSION",
      text: "Music without compromise. An honest expression of everything that lives within.",
    },
    {
      number: "03",
      title: "ETERNAL DARKNESS",
      text: "Darkness is not an absence of light. It is a world of its own.",
    },
  ];

  return (
    <section
      id="manifesto"
      className="relative overflow-hidden border-y border-stone-800/50 bg-[#090909] px-5 py-24 text-stone-200 sm:px-8 sm:py-32 lg:px-16 lg:py-40"
    >
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-red-950/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-stone-500/5 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Top label */}
        <div className="mb-16 flex items-center justify-between border-b border-stone-800/70 pb-5 sm:mb-24">
          <span className="text-[9px] tracking-[0.4em] text-stone-500 sm:text-[10px]">
            THE CRYPT — OUR PHILOSOPHY
          </span>

          <span className="text-[9px] tracking-[0.3em] text-red-900 sm:text-[10px]">
            EST. MMXXII
          </span>
        </div>

        <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">

          {/* Left side */}
          <div className="flex flex-col justify-between">
            <div>
              <p className="mb-6 text-[10px] tracking-[0.4em] text-red-800">
                [ THE MANIFESTO ]
              </p>

              <h2 className="font-serif text-5xl leading-[0.95] tracking-tight text-stone-200 sm:text-7xl lg:text-8xl">
                WE ARE
                <br />
                <span className="italic text-stone-500">THE</span>
                <br />
                DARKNESS.
              </h2>
            </div>

            <div className="mt-14 max-w-xs lg:mt-24">
              <div className="mb-5 h-px w-16 bg-red-900" />

              <p className="font-serif text-xl leading-relaxed text-stone-400 sm:text-2xl">
                Born from darkness.
                <br />
                Driven by conviction.
                <br />
                Bound by nothing.
              </p>
            </div>
          </div>

          {/* Right side */}
          <div className="flex flex-col justify-center">
            <p className="mb-12 max-w-xl font-serif text-2xl leading-relaxed text-stone-300 sm:text-3xl lg:mb-16">
              We are not here to be understood.
              We are here to express what cannot be spoken.
            </p>

            <div className="border-t border-stone-800/70">
              {principles.map((item) => (
                <div
                  key={item.number}
                  className="group grid grid-cols-[36px_1fr] gap-4 border-b border-stone-800/70 py-7 transition-colors duration-500 hover:border-red-900/60 sm:grid-cols-[50px_1fr] sm:gap-6 sm:py-9"
                >
                  <span className="pt-1 font-mono text-[10px] text-red-900 transition-colors group-hover:text-red-600">
                    {item.number}
                  </span>

                  <div>
                    <h3 className="mb-3 font-serif text-xl tracking-[0.12em] text-stone-200 transition-colors duration-300 group-hover:text-white sm:text-2xl">
                      {item.title}
                    </h3>

                    <p className="max-w-md text-xs leading-7 tracking-wide text-stone-500 sm:text-sm">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 flex items-center justify-between">
              <span className="text-[9px] tracking-[0.3em] text-stone-600">
                THIS IS OUR WAY
              </span>

              <span className="font-serif text-2xl italic text-red-950">
                THE CRYPT
              </span>
            </div>
          </div>
        </div>

        {/* Bottom statement */}
        <div className="mt-24 overflow-hidden border-t border-stone-800/70 pt-8 sm:mt-32">
          <p className="select-none whitespace-nowrap text-center font-serif text-[12vw] leading-none tracking-tighter text-stone-900">
            BEYOND THE LIGHT
          </p>
        </div>
      </div>
    </section>
  );
}
