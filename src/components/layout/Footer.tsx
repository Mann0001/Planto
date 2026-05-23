import { BrandLogo } from "@/components/ui/BrandLogo";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "Type’s Of plant’s", href: "#plants-type" },
  { label: "Contact", href: "#contact" },
  { label: "Privacy", href: "#contact" },
];

export function Footer() {
  return (
    <footer id="contact" className="mt-8 bg-[#1b2a1a] px-4 py-14 sm:px-8 md:py-16 lg:px-10">
      {/* Main Footer Grid */}
      <div className="mx-auto grid max-w-[92rem] gap-12 md:grid-cols-[1.1fr_0.48fr_0.95fr] md:items-start">
        {/* Left */}
        <div>
          <BrandLogo size="lg" />

          <p className="mt-7 max-w-md text-lg font-semibold leading-tight text-white/90 md:text-xl">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua.
          </p>

          {/* Socials */}
          <div className="mt-20 flex gap-10 text-base font-extrabold text-white/92">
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

        {/* Middle */}
        <nav className="md:justify-self-center" aria-label="Footer links">
          <h2 className="text-lg font-extrabold text-white">Quick Link’s</h2>

          <ul className="mt-7 space-y-4 text-base font-medium text-white/92">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="transition hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right */}
        <div className="md:justify-self-end">
          <h2 className="text-lg font-extrabold text-white">For Every Update.</h2>

          <form className="mt-10 flex h-11 w-full max-w-md overflow-hidden rounded-md border border-white/85 md:w-[26rem]">
            <label className="sr-only" htmlFor="newsletter-email">
              Email address
            </label>

            <input
              id="newsletter-email"
              type="email"
              placeholder="Enter Email"
              className="min-w-0 flex-1 bg-transparent px-5 text-base font-medium text-white outline-none placeholder:text-white/62"
            />

            <button className="m-1 rounded bg-white px-4 text-sm font-extrabold text-[#1b281b] transition hover:bg-white/88">
              SUBSCRIBE
            </button>
          </form>

          {/* Copyright */}
          <p className="mt-36 text-base font-extrabold text-white/92">planto © all right reserve</p>
        </div>
      </div>
    </footer>
  );
}
