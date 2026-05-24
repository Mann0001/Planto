import { ChevronRight, Play } from "lucide-react";

import { featuredPlant, heroReview } from "@/data/plants";

import { GlassCard } from "@/components/ui/GlassCard";
import { OutlineButton } from "@/components/ui/Controls";
import { CurvedGlassCard } from "@/components/ui/CurvedGlassCard";

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-24 md:pt-28 lg:pt-32">
      <div className="grid w-full grid-cols-1 items-center gap-8 md:grid-cols-[1.05fr_0.95fr] md:gap-12 lg:gap-16">
        {/* LEFT */}
        <div className="flex min-h-[auto] flex-col justify-start pt-8 md:min-h-[36rem] lg:min-h-[44rem]">
          <div className="max-w-full">
            <h1 className="max-w-full text-[2.5rem] font-semibold leading-[1.1] tracking-normal text-[#d5dbd2] sm:text-[3.5rem] md:text-[4.5rem] lg:text-[5.4rem] xl:text-[5.8rem] 2xl:text-[6.15rem]">
              Breath Natural
            </h1>

            <p className="mt-4 max-w-full text-[0.95rem] leading-[1.55] text-white/68 sm:text-[1rem] md:mt-6 md:max-w-[34rem] md:text-[1.05rem]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8 md:gap-5">
              <OutlineButton>Explore</OutlineButton>

              <button className="inline-flex items-center gap-3 text-sm font-medium text-white/72 transition hover:text-white">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/60">
                  <Play className="ml-1 h-5 w-5 fill-current" />
                </span>

                <span className="whitespace-nowrap">Live Demo...</span>
              </button>
            </div>
          </div>

          <GlassCard className="mt-12 w-full max-w-[22rem] rounded-[3rem] px-6 py-5 sm:px-8 sm:py-7 md:mt-20 lg:mt-24">
            <div className="flex items-center gap-4 sm:gap-5">
              <img
                src={heroReview.image}
                alt={heroReview.name}
                className="h-12 w-12 shrink-0 rounded-full object-cover sm:h-14 sm:w-14"
              />

              <div className="min-w-0 flex-1">
                <p className="text-lg font-semibold leading-none text-[#f2f4ef] sm:text-xl">
                  {heroReview.name}
                </p>

                <p className="mt-2 text-xs tracking-[0.28em] text-yellow-300 sm:mt-3">
                  {"\u2605".repeat(heroReview.rating)}
                </p>
              </div>
            </div>

            <p className="mt-6 max-w-full text-base leading-[1.55] text-[#d9ded7]/76 sm:mt-9 sm:max-w-[18rem]">
              {heroReview.text}
            </p>
          </GlassCard>
        </div>

        {/* RIGHT */}
        <div className="flex items-start justify-end">
          <CurvedGlassCard
            image={featuredPlant.image}
            className="w-full max-w-[28rem] md:w-[28rem]"
            imageClassName="top-[-5rem] left-1/2 w-[82%]"
            contentClassName="justify-end px-[2.5rem] pb-[0.3rem] pt-[19.5rem] -translate-y-[2rem] sm:px-[3rem] md:px-[3.6rem]"
            minContentHeight="min-h-[32rem]"
          >
            <div className="flex h-full flex-col justify-between">
              <div>
                <p className="text-sm text-white/60 sm:text-base">
                  {featuredPlant.eyebrow}
                </p>

                <div className="mt-3 flex items-center justify-between gap-4 sm:mt-4 sm:gap-10">
                  <h2 className="whitespace-nowrap text-[1.8rem] leading-[0.92] text-white/80 sm:text-[2.2rem] md:text-[2.7rem]">
                    {featuredPlant.name}
                  </h2>

                  <button
                    className="translate-x-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white"
                    aria-label={`View ${featuredPlant.name}`}
                  >
                    <ChevronRight className="h-7 w-7" />
                  </button>
                </div>

                <OutlineButton className="mt-6 h-12 w-full max-w-[10rem] rounded-xl text-base sm:mt-8 sm:w-40 sm:text-lg">
                  Buy Now
                </OutlineButton>
              </div>

              <div className="pt-[2rem] flex items-center justify-center gap-3 sm:pt-[3rem]">
                <span className="h-1 w-5 rounded-full bg-white/90" />
                <span className="h-1 w-1 rounded-full bg-white/90" />
                <span className="h-1 w-1 rounded-full bg-white/90" />
              </div>
            </div>
          </CurvedGlassCard>
        </div>
      </div>
    </section>
  );
}