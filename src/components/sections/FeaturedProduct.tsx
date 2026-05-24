import { ChevronLeft, ChevronRight } from "lucide-react";
import { OutlineButton } from "@/components/ui/Controls";
import { GlassCard } from "@/components/ui/GlassCard";
import plant9 from "@/assets/svgs/plant9.svg";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FeaturedProduct() {
  return (
    <section className="py-12 md:py-16 lg:py-20">
      <SectionHeading>Our Best o2</SectionHeading>

      <GlassCard className="relative mt-12 min-h-[auto] overflow-visible rounded-[2.5rem] px-6 py-8 md:min-h-[30rem] md:rounded-[4rem] md:px-12 md:py-12 lg:min-h-[36rem] lg:px-16 lg:py-16">
        <div className="relative z-10 order-1 mb-8 md:absolute md:top-[-12.5rem] md:left-0 md:mb-0">
          <img
            src={plant9}
            alt="Featured plant"
            className="mx-auto h-[18rem] w-auto max-w-full md:h-[32rem] lg:h-[41rem]"
          />
        </div>

        <div className="relative z-20 order-2 md:ml-[50%] md:pt-10">
          <h3 className="max-w-full text-xl font-extrabold leading-tight text-white/76 md:max-w-xl md:text-2xl lg:text-3xl">
            We Have Small And Best O2 Plants Collection's
          </h3>
          <p className="mt-4 max-w-full text-base font-semibold leading-snug text-white/70 md:mt-6 md:max-w-xl md:text-lg">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua
          </p>
          <p className="mt-4 max-w-full text-base font-semibold leading-snug text-white/70 md:mt-6 md:max-w-xl md:text-lg">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 md:mt-8 md:gap-6">
            <OutlineButton>Explore</OutlineButton>
            <div className="flex items-center gap-4 text-white/70 md:gap-6">
              <button aria-label="Previous plant" className="transition hover:text-white">
                <ChevronLeft className="h-6 w-6 md:h-7 md:w-7" />
              </button>
              <span className="text-sm font-extrabold text-white/78">01/04</span>
              <button aria-label="Next plant" className="transition hover:text-white">
                <ChevronRight className="h-6 w-6 md:h-7 md:w-7" />
              </button>
            </div>
          </div>
        </div>
      </GlassCard>

      <div className="mt-16 flex items-center justify-center gap-3 md:mt-20 md:gap-4">
        <span className="h-1.5 w-5 rounded-full bg-white/80 sm:w-6" />
        <span className="h-2 w-2 rounded-full bg-white/80" />
        <span className="h-2 w-2 rounded-full bg-white/80" />
      </div>
    </section>
  );
}
