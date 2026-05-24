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

          <GlassCard className="mt-12 max-w-[22rem] rounded-[3rem] px-6 py-5 sm:px-8 sm:py-7 md:mt-20 lg:mt-24">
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
            className="max-w-[40rem]"
            imageClassName="top-[-3rem] left-1/2 w-[100%]"
            contentClassName="justify-end px-[3.6rem] pb-6 pt-[20rem]"
            minContentHeight="min-h-[42rem]"
          >
            <div className="flex h-full flex-col justify-between">
              <p className="text-lg text-white/60">
                {featuredPlant.eyebrow}
              </p>

              <h2 className="mt-4 whitespace-nowrap text-[3rem] leading-[0.92] text-white/80">
                {featuredPlant.name}
              </h2>

              <div className="mt-8 flex items-center justify-between">
                <OutlineButton className="h-14 w-full max-w-[12rem] rounded-xl text-lg">
                  Buy Now
                </OutlineButton>

                <button
                  className="ml-4 flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white"
                  aria-label={`View ${featuredPlant.name}`}
                >
                  <ChevronRight className="h-9 w-9" />
                </button>
              </div>

              <div className="pt-[2.5rem] flex items-center justify-center gap-3">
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