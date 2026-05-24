import { BrandLogo } from "@/components/ui/BrandLogo";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "Type's Of plant's", href: "#plants-type" },
  { label: "Contact", href: "#contact" },
  { label: "Privacy", href: "#contact" },
];

export function Footer() {
  return (
    <footer id="contact" className="mt-8 bg-[#1d2b1b] px-4 py-12 sm:px-6 sm:py-14 md:px-8 md:py-16 lg:px-10">
      <div className="mx-auto grid max-w-[92rem] gap-10 md:grid-cols-[1.1fr_0.48fr_0.95fr] md:gap-12 md:items-start">
        <div>
          <BrandLogo size="lg" />

          <p className="mt-6 max-w-md text-base font-normal leading-tight text-white/90 sm:mt-7 sm:text-lg md:text-xl">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua.
          </p>

          <div className="mt-12 flex gap-8 text-base font-extrabold text-white/92 sm:mt-16 sm:gap-10">
            <a href="/" className="transition hover:text-white">
              FB
            </a>

            <a href="/" className="transition hover:text-white">
              TW
            </a>

            <a href="/" className="transition hover:text-white">
              LI
            </a>
          </div>
        </div>

        <nav className="md:justify-self-center" aria-label="Footer links">
          <h2 className="text-lg font-extrabold text-white">Quick Link's</h2>

          <ul className="mt-6 space-y-3 text-base font-medium text-white/92 sm:mt-7 sm:space-y-4">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="transition hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:justify-self-end">
          <h2 className="text-lg font-extrabold text-white">For Every Update.</h2>

          <form className="mt-8 flex h-11 w-full max-w-full overflow-hidden rounded-md border border-white/85 sm:mt-10 sm:max-w-md md:w-[26rem]">
            <label className="sr-only" htmlFor="newsletter-email">
              Email address
            </label>

            <input
              id="newsletter-email"
              type="email"
              placeholder="Enter Email"
              className="min-w-0 flex-1 bg-transparent px-4 text-sm font-medium text-white outline-none placeholder:text-white/62 sm:px-5 sm:text-base"
            />

            <button className="m-1 rounded bg-white px-3 text-xs font-extrabold text-[#1b281b] transition hover:bg-white/88 sm:px-4 sm:text-sm">
              SUBSCRIBE
            </button>
          </form>

          <p className="mt-12 text-sm font-normal text-white/92 sm:mt-16 sm:text-base md:mt-36">planto © all right reserve</p>
        </div>
      </div>
    </footer>
  );
}
