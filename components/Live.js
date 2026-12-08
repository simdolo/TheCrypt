
"use client";

const concerts = [
  {
    date: {
      day: "14",
      month: "MAR",
      year: "2027",
    },
    venue: "Collosseum Club",
    city: "Košice",
    country: "Slovakia",
    status: "Upcoming",
    ticketUrl: "#",
  },
  {
    date: {
      day: "22",
      month: "APR",
      year: "2027",
    },
    venue: "Randal Club",
    city: "Bratislava",
    country: "Slovakia",
    status: "Upcoming",
    ticketUrl: "#",
  },
  {
    date: {
      day: "08",
      month: "MAY",
      year: "2027",
    },
    venue: "Underground Venue",
    city: "Brno",
    country: "Czech Republic",
    status: "Upcoming",
    ticketUrl: "#",
  },
];

export default function Concerts() {
  return (
    <section className="relative min-h-screen text-stone-200">

      {/* Top ornament */}
      <div className="mx-auto flex max-w-7xl items-center justify-center px-6 pt-24">
        <div className="h-px flex-1 bg-stone-700/50" />

        <span className="mx-6 font-serif text-xs tracking-[0.4em] text-stone-500">
          MMXXVII
        </span>

        <div className="h-px flex-1 bg-stone-700/50" />
      </div>

      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32" id="upcoming">

        {/* Heading */}
        <div className="mb-20 flex items-end justify-between">
          <div>
            <p className="mb-4 text-[10px] uppercase tracking-[0.5em] text-stone-500">
              Witness the darkness
            </p>

            <h1 className="font-serif text-5xl uppercase tracking-[0.12em] md:text-7xl">
              Live Rituals
            </h1>

            <p className="mt-5 max-w-md text-sm leading-7 text-stone-500">
              Upcoming appearances and gatherings of THE CRYPT.
            </p>
          </div>

          <span className="hidden font-serif text-6xl italic text-stone-700 md:block">
            III
          </span>
        </div>

        {/* Concert list */}
        <div className="border-t border-stone-800">

          {concerts.map((concert, index) => (
            <div
              key={concert.date.day + concert.venue}
              className="group relative grid gap-6 border-b border-stone-800 py-9 transition-colors duration-500 hover:bg-stone-900/40 md:grid-cols-[130px_1fr_auto] md:items-center md:gap-10 md:px-6"
            >

              {/* Date */}
              <div className="flex items-center gap-3 md:block">
                <span className="font-serif text-5xl text-stone-200 transition-colors duration-500 group-hover:text-[#9b3832]">
                  {concert.date.day}
                </span>

                <div className="md:mt-1">
                  <p className="text-xs tracking-[0.3em] text-stone-400">
                    {concert.date.month}
                  </p>

                  <p className="text-[10px] tracking-[0.2em] text-stone-600">
                    {concert.date.year}
                  </p>
                </div>
              </div>

              {/* Venue information */}
              <div>
                <p className="mb-2 text-[9px] uppercase tracking-[0.4em] text-stone-600">
                  {String(index + 1).padStart(2, "0")} / {concert.country}
                </p>

                <h2 className="font-serif text-2xl uppercase tracking-[0.08em] transition-colors duration-500 group-hover:text-stone-100 md:text-3xl">
                  {concert.venue}
                </h2>

                <p className="mt-2 text-xs tracking-[0.15em] text-stone-500">
                  {concert.city}
                </p>
              </div>

              {/* Ticket */}
              <div className="flex items-center justify-between gap-6 md:justify-end">

                <span className="text-[9px] uppercase tracking-[0.25em] text-stone-500">
                  {concert.status}
                </span>

                <a
                  href={concert.ticketUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-stone-700 px-5 py-3 text-[9px] uppercase tracking-[0.25em] text-stone-300 transition-all duration-300 hover:border-[#9b3832] hover:bg-[#3a0808]/30 hover:text-white"
                >
                  Tickets ↗
                </a>
              </div>

            </div>
          ))}

        </div>

        {/* Empty state can be added later */}

        {/* Bottom ornament */}
        <div className="mt-24 flex items-center justify-center gap-6">
          <div className="h-px w-20 bg-stone-800" />

          <span className="font-serif text-lg text-stone-600">
            ✦
          </span>

          <p className="font-serif text-xs uppercase tracking-[0.4em] text-stone-600">
            Await the gathering
          </p>

          <span className="font-serif text-lg text-stone-600">
            ✦
          </span>

          <div className="h-px w-20 bg-stone-800" />
        </div>

      </div>
    </section>
  );
}
