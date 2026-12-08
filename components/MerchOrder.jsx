
"use client";

import { useEffect, useState } from "react";

export default function MerchOrder() {
  const [selectedShirt, setSelectedShirt] = useState(null);

  useEffect(() => {
    const handleSelect = (event) => {
      setSelectedShirt(event.detail);
    };

    window.addEventListener("merch-select", handleSelect);

    return () => {
      window.removeEventListener("merch-select", handleSelect);
    };
  }, []);

  return (
    <section
      id="merch-order"
      className="relative overflow-hidden border-t border-stone-800 text-stone-200"
    >
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">

        {/* Heading */}
        <div className="mb-16">
          <p className="mb-4 text-[10px] uppercase tracking-[0.5em] text-stone-500">
            Join the congregation
          </p>

          <h2 className="font-serif text-5xl uppercase tracking-widest md:text-7xl">
            Place an order
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-8 text-stone-500">
            Fill in the form below to order your merchandise.
            We will contact you with further details regarding
            payment and delivery.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("Order form submitted!");
          }}
          className="grid gap-12 md:grid-cols-2"
        >

          {/* Left column */}
          <div className="space-y-8">

            <div>
              <label className="mb-3 block text-[10px] uppercase tracking-[0.3em] text-stone-500">
                Full name
              </label>

              <input
                required
                type="text"
                placeholder="Your name"
                className="w-full border-b border-stone-700 bg-transparent py-4 text-sm outline-none transition-colors focus:border-stone-300 placeholder:text-stone-700"
              />
            </div>

            <div>
              <label className="mb-3 block text-[10px] uppercase tracking-[0.3em] text-stone-500">
                Email address
              </label>

              <input
                required
                type="email"
                placeholder="your@email.com"
                className="w-full border-b border-stone-700 bg-transparent py-4 text-sm outline-none transition-colors focus:border-stone-300 placeholder:text-stone-700"
              />
            </div>

            <div>
              <label className="mb-3 block text-[10px] uppercase tracking-[0.3em] text-stone-500">
                Phone number
              </label>

              <input
                type="tel"
                placeholder="+421 ..."
                className="w-full border-b border-stone-700 bg-transparent py-4 text-sm outline-none transition-colors focus:border-stone-300 placeholder:text-stone-700"
              />
            </div>

            <div>
              <label className="mb-3 block text-[10px] uppercase tracking-[0.3em] text-stone-500">
                Delivery address
              </label>

              <textarea
                required
                rows="3"
                placeholder="Street, city, postal code, country"
                className="w-full resize-none border-b border-stone-700 bg-transparent py-4 text-sm outline-none transition-colors focus:border-stone-300 placeholder:text-stone-700"
              />
            </div>

          </div>

          {/* Right column */}
          <div className="space-y-8">

            <div>
              <label className="mb-3 block text-[10px] uppercase tracking-[0.3em] text-stone-500">
                Selected shirt
              </label>

              <select
                required
                value={selectedShirt?.id || ""}
                onChange={(e) => {
                  const shirts = [
                    { id: 1, name: "The Crypt" },
                    { id: 2, name: "Into The Abyss" },
                    { id: 3, name: "Beyond The Veil" },
                  ];

                  setSelectedShirt(
                    shirts.find((s) => s.id === Number(e.target.value))
                  );
                }}
                className="w-full border-b border-stone-700 bg-[#090807] py-4 text-sm text-stone-300 outline-none focus:border-stone-300"
              >
                <option value="">Choose a design</option>
                <option value="1">The Crypt</option>
                <option value="2">Into The Abyss</option>
                <option value="3">Beyond The Veil</option>
              </select>
            </div>

            <div>
              <label className="mb-3 block text-[10px] uppercase tracking-[0.3em] text-stone-500">
                Size
              </label>

              <select
                required
                className="w-full border-b border-stone-700 bg-[#090807] py-4 text-sm text-stone-300 outline-none focus:border-stone-300"
              >
                <option value="">Choose a size</option>
                <option>S</option>
                <option>M</option>
                <option>L</option>
                <option>XL</option>
                <option>XXL</option>
              </select>
            </div>

            <div>
              <label className="mb-3 block text-[10px] uppercase tracking-[0.3em] text-stone-500">
                Quantity
              </label>

              <input
                required
                type="number"
                min="1"
                defaultValue="1"
                className="w-full border-b border-stone-700 bg-transparent py-4 text-sm outline-none focus:border-stone-300"
              />
            </div>

            <div>
              <label className="mb-3 block text-[10px] uppercase tracking-[0.3em] text-stone-500">
                Additional information
              </label>

              <textarea
                rows="3"
                placeholder="Anything we should know?"
                className="w-full resize-none border-b border-stone-700 bg-transparent py-4 text-sm outline-none focus:border-stone-300 placeholder:text-stone-700"
              />
            </div>

            <button
              type="submit"
              className="button-old w-full cursor-pointer"
            >
              Submit order →
            </button>

          </div>
        </form>

        <div className="mt-16 border-t border-stone-800 pt-8 text-center">
          <p className="text-[9px] uppercase tracking-[0.4em] text-stone-700">
            THE CRYPT · Official Merchandise
          </p>
        </div>

      </div>
    </section>
  );
}
