export default function Hero() {
  return (
    <section className="relative flex min-h-[85svh] items-center justify-center overflow-hidden text-stone-200" id="grand-mask">

      {/* Background image */}
      <img
        src="/images/Hero.png"
        alt="THE CRYPT live"
        className="absolute inset-0 h-full w-full object-cover object-center grayscale"
      />

    </section>
  );
}
