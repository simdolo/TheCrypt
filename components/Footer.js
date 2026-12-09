
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-stone-800/60 bg-[#090909] px-6 py-12 text-stone-400 md:px-12">

      <div className="mx-auto max-w-7xl">

        {/* Top section */}
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">

          {/* Brand */}
          <div className="max-w-sm">
            <Link
              href="/"
              className="font-serif text-3xl tracking-[0.2em] text-stone-200 transition-colors hover:text-white"
            >
              THE CRYPT
            </Link>

            <p className="mt-4 max-w-xs text-xs leading-6 tracking-wide text-stone-500">
              A descent into darkness.
              <br />
              Music born from the shadows.
            </p>
          </div>

          {/* Navigation */}
          <div className="grid grid-cols-2 gap-12 sm:gap-20">

            <div>
              <h3 className="mb-5 text-[10px] tracking-[0.3em] text-stone-200">
                EXPLORE
              </h3>

              <ul className="space-y-3 text-xs tracking-wider">
                <li>
                  <Link href="/" className="transition-colors hover:text-white">
                    HOME
                  </Link>
                </li>
                <li>
                  <Link href="/merch" className="transition-colors hover:text-white">
                    MERCH
                  </Link>
                </li>
                <li>
                  <Link href="/liveconcerts" className="transition-colors hover:text-white">
                    LIVE
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="transition-colors hover:text-white">
                    CONTACT
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-5 text-[10px] tracking-[0.3em] text-stone-200">
                FOLLOW
              </h3>

              <ul className="space-y-3 text-xs tracking-wider">
                {/* Add your actual social media URLs */}
                <li>
                  <a href="#" className="transition-colors hover:text-white">
                    INSTAGRAM
                  </a>
                </li>
                <li>
                  <a href="#" className="transition-colors hover:text-white">
                    YOUTUBE
                  </a>
                </li>
                <li>
                  <a href="#" className="transition-colors hover:text-white">
                    SPOTIFY
                  </a>
                </li>
              </ul>
            </div>

          </div>
        </div>

        {/* Bottom section */}
        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-stone-800/50 pt-6 text-[9px] tracking-[0.2em] sm:flex-row sm:items-center">

          <p className="text-stone-600">
            © {new Date().getFullYear()} THE CRYPT. ALL RIGHTS RESERVED.
          </p>

          <p className="text-stone-700">
            BORN IN DARKNESS.
          </p>

        </div>

      </div>
    </footer>
  );
}
