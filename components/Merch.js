"use client";

const shirts = [
  {
    id: 1,
    name: "Equinox",
    subtitle: "Official Equinox Festival Design",
    description:
      "The original theme of the first Equinox festival. A symbol of begining of new era.",
    price: "25 €",
    image: "/images/shirts/Equi_main.png",
    sizes: ["S", "M", "L", "XL", "XXL"],
    number: "I",
  },
  {
    id: 2,
    name: "Non Serviam",
    subtitle: "Limited design",
    description:
      "Equinox Design, I WILL NOT SERVE!",
    price: "25 €",
    image: "/images/shirts/Equi_priest.png",
    sizes: ["S", "M", "L", "XL", "XXL"],
    number: "II",
  },
  {
    id: 3,
    name: "Nec Plus Ultra",
    subtitle: "Special edition",
    description:
      "A tribute to the darkness that lies beyond the all known boundaries of a man.",
    price: "25 €",
    image: "/images/shirts/NecPlus.png",
    sizes: ["S", "M", "L", "XL", "XXL"],
    number: "III",
  },
];

export default function Merch() {
  const scrollToOrder = (shirt) => {
    const form = document.getElementById("merch-order");

    if (form) {
      form.scrollIntoView({ behavior: "smooth" });

      // Optional: pass selected product to the order form
      window.dispatchEvent(
        new CustomEvent("merch-select", {
          detail: shirt,
        })
      );
    }
  };

  return (
    <section className="relative overflow-hidden text-stone-200" id="merch">

      {/* Top ornament */}
      <div className="relative mx-auto flex max-w-7xl items-center justify-center px-6 pt-24">
        <div className="h-px flex-1 bg-stone-700/50" />

        <div className="mx-6 flex items-center gap-4 text-stone-500">
          <span className="text-xs">✦</span>
          <span className="font-serif text-xs tracking-[0.4em]">
            THE COLLECTION
          </span>
          <span className="text-xs">✦</span>
        </div>

        <div className="h-px flex-1 bg-stone-700/50" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-28">

        {/* Heading */}
        <div className="mb-16 flex items-end justify-between">
          <div>
            <p className="mb-4 text-[10px] uppercase tracking-[0.5em] text-stone-500">
              Wear the darkness
            </p>

            <h2 className="font-serif text-5xl uppercase tracking-[0.08em] text-stone-100 md:text-7xl">
              Merchandise
            </h2>
          </div>

          <span className="hidden font-serif text-6xl italic text-stone-700 md:block">
            III
          </span>
        </div>

        {/* Intro */}
        <div className="mb-16 grid gap-8 md:grid-cols-[1fr_1.4fr]">
          <p className="font-serif text-2xl italic leading-relaxed text-stone-400 md:text-3xl">
            Carry the mark.
            <br />
            Become part of the congregation.
          </p>

          <div className="flex items-end">
            <p className="max-w-xl text-sm leading-8 text-stone-500">
              Official merchandise of THE CRYPT.
              Three designs forged in darkness, created for those
              who walk beyond the veil. Choose your design and
              place your order below.
            </p>
          </div>
        </div>

        {/* Products */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {shirts.map((shirt) => (
            <article
              key={shirt.id}
              className="group relative"
            >

              {/* Product image */}
              <div className="relative overflow-hidden border border-stone-800 bg-[#11100d]">

                <div className="absolute left-5 top-5 z-10 font-serif text-sm tracking-widest text-stone-500">
                  {shirt.number}
                </div>

                <div className="absolute right-5 top-5 z-10 text-[9px] uppercase tracking-[0.3em] text-stone-500">
                  THE CRYPT
                </div>

                <div className="aspect-4/5 overflow-hidden">
                  <img
                    src={shirt.image}
                    alt={shirt.name}
                    className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                  />
                </div>

                {/* Image overlay */}
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/30 to-transparent" />

                {/* Frame */}
                <div className="pointer-events-none absolute inset-4 border border-stone-300/10 transition-colors duration-500 group-hover:border-stone-300/30" />
              </div>

              {/* Product information */}
              <div className="border-b border-stone-800 py-7">

                <div className="mb-3 flex items-center justify-between">
                  <p className="text-[9px] uppercase tracking-[0.35em] text-stone-600">
                    {shirt.subtitle}
                  </p>

                  <span className="font-serif text-lg text-stone-300">
                    {shirt.price}
                  </span>
                </div>

                <h3 className="mb-4 font-serif text-2xl uppercase tracking-widest text-stone-200">
                  {shirt.name}
                </h3>

                <p className="min-h-14 text-sm leading-7 text-stone-500">
                  {shirt.description}
                </p>

                {/* Sizes */}
                <div className="mt-6 flex items-center gap-3">
                  <span className="mr-2 text-[9px] uppercase tracking-[0.25em] text-stone-600">
                    Sizes
                  </span>

                  {shirt.sizes.map((size) => (
                    <span
                      key={size}
                      className="text-[10px] text-stone-400"
                    >
                      {size}
                    </span>
                  ))}
                </div>

                {/* Order button */}
                <button
                  onClick={() => scrollToOrder(shirt)}
                  className="button-old mt-7 w-full cursor-pointer"
                >
                  Order this shirt
                  <span className="ml-3 transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </button>

              </div>
            </article>
          ))}
        </div>

        {/* Bottom information */}
        <div className="mt-20 flex flex-col items-center justify-center gap-5 text-center">

          <div className="h-px w-24 bg-stone-800" />

          <p className="font-serif text-xl italic text-stone-500">
            No middlemen. No compromises.
          </p>

          <p className="max-w-md text-[10px] uppercase leading-6 tracking-[0.3em] text-stone-700">
            Every order supports the underground.
            Thank you for supporting THE CRYPT.
          </p>

          <span className="mt-3 text-lg text-stone-600">✦</span>

        </div>

      </div>
    </section>
  );
}
