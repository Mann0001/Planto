import { ChevronLeft, ChevronRight } from "lucide-react";
import { OutlineButton } from "@/components/ui/Controls";
import { GlassCard } from "@/components/ui/GlassCard";
import plant9 from "@/assets/svgs/plant9.svg";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FeaturedProduct() {
  return (
    <section className="py-16 md:py-20">
      <SectionHeading>Our Best o2</SectionHeading>

      <GlassCard className="relative mt-[7rem] min-h-[30rem] overflow-visible rounded-[4rem] px-8 py-12 md:h-[30rem] md:px-16 md:py-16">
        <div className="relative z-10 md:absolute md:-left-4 md:-top-48">
          <img
            src={plant9}
            alt="Featured plant"
            className="mx-auto -mt-28 h-[32rem] w-auto md:mt-0 md:h-[41rem]"
          />
        </div>

        <div className="relative z-20 md:ml-[45%]">
          <h3 className="max-w-xl text-2xl font-extrabold leading-tight text-white/76 md:text-3xl">
            We Have Small And Best O2 Plants Collection's
          </h3>
          <p className="mt-7 max-w-xl text-lg font-semibold leading-snug text-white/70">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua
          </p>
          <p className="mt-8 max-w-xl text-lg font-semibold leading-snug text-white/70">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
            <OutlineButton>Explore</OutlineButton>
            <div className="flex items-center gap-6 text-white/70">
              <button aria-label="Previous plant" className="transition hover:text-white">
                <ChevronLeft className="h-7 w-7" />
              </button>
              <span className="text-sm font-extrabold text-white/78">01/04</span>
              <button aria-label="Next plant" className="transition hover:text-white">
                <ChevronRight className="h-7 w-7" />
              </button>
            </div>
          </div>
        </div>
      </GlassCard>

      <div className="mt-24 flex items-center justify-center gap-3">
        <span className="h-1.5 w-6 rounded-full bg-white/80" />
        <span className="h-2 w-2 rounded-full bg-white/80" />
        <span className="h-2 w-2 rounded-full bg-white/80" />
      </div>
    </section>
  );
}
