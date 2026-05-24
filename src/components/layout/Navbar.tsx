import { ChevronDown, Menu, Search, ShoppingBag } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";

const links = ["Home", "Plants Type", "More", "Contact"];

export function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-50 px-4 py-5 sm:px-6 sm:py-6 lg:px-10">
      <nav className="mx-auto flex w-full max-w-[92rem] items-center justify-between">
        <BrandLogo />

        <ul className="hidden items-center gap-8 text-base font-medium text-white/78 lg:flex lg:flex-1 lg:justify-center lg:gap-12 xl:gap-16">
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase().replaceAll(" ", "-")}`}
                className="inline-flex items-center gap-1 transition hover:text-white"
              >
                {link}
                {link === "Plants Type" ? <ChevronDown className="h-4 w-4" /> : null}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4 text-white/78 sm:gap-6 xl:gap-12">
          <button aria-label="Search" className="transition hover:text-white">
            <Search className="h-5 w-5" />
          </button>

          <button aria-label="Shopping cart" className="transition hover:text-white">
            <ShoppingBag className="h-5 w-5" />
          </button>

          <button aria-label="Open menu" className="transition hover:text-white">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </nav>
    </header>
  );
}
