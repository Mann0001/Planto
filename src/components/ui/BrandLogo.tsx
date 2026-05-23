import logo from "@/assets/svgs/logo.svg";

type BrandLogoProps = {
  size?: "sm" | "lg";
};

export function BrandLogo({ size = "sm" }: BrandLogoProps) {
  const large = size === "lg";

  return (
    <a href="#home" className="inline-flex items-center" aria-label="Planto home">
      <img src={logo} alt="Planto plant logo" className="h-14 w-14 mr-3 object-contain" />
      <span
        className={`${large ? "text-2xl md:text-3xl" : "text-xl"} font-extrabold tracking-normal text-white/80`}
      >
        Planto.
      </span>
    </a>
  );
}
