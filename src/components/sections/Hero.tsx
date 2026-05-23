import { ChevronRight, Play } from "lucide-react";

import { featuredPlant, heroReview } from "@/data/plants";

import { GlassCard } from "@/components/ui/GlassCard";
import { OutlineButton } from "@/components/ui/Controls";
import { CurvedGlassCard } from "@/components/ui/CurvedGlassCard";

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-30">
      <div className="grid w-full grid-cols-[1.05fr_0.95fr] items-center gap-12">
        {/* LEFT */}
        <div className="flex min-h-[44rem] flex-col justify-start pt-28">
          <div className="max-w-[46rem]">
            <h1 className="max-w-[48rem] text-[5.4rem] font-semibold leading-[0.98] tracking-normal text-[#d5dbd2] lg:text-[5.8rem] xl:text-[6.15rem]">
              Breath Natural
            </h1>

            <p className="mt-6 max-w-[34rem] text-[1.05rem] leading-[1.55] text-white/68">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua.
            </p>

            <div className="mt-8 flex items-center gap-5">
              <OutlineButton>Explore</OutlineButton>

              <button className="inline-flex items-center gap-3 text-sm font-medium text-white/72 transition hover:text-white">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/60">
                  <Play className="ml-1 h-5 w-5 fill-current" />
                </span>

                Live Demo...
              </button>
            </div>
          </div>

          <GlassCard className="mt-20 w-[22rem] rounded-[3rem] px-8 py-7 lg:mt-24">
            <div className="flex items-center gap-5">
              <img
                src={heroReview.image}
                alt={heroReview.name}
                className="h-14 w-14 rounded-full object-cover"
              />

              <div>
                <p className="text-xl font-semibold leading-none text-[#f2f4ef]">
                  {heroReview.name}
                </p>

                <p className="mt-3 text-xs tracking-[0.28em] text-yellow-300">
                  {"\u2605".repeat(heroReview.rating)}
                </p>
              </div>
            </div>

            <p className="mt-9 max-w-[18rem] text-lg leading-[1.55] text-[#d9ded7]/76">
              {heroReview.text}
            </p>
          </GlassCard>
        </div>

        {/* RIGHT */}
        <div className="flex items-start justify-end">
          <CurvedGlassCard
            image={featuredPlant.image}
            className="aspect-[0.79] w-[28rem]"
            shapeWrapperClassName="inset-x-0 top-[1.2rem] h-[97%]"
            shapeClassName="h-full w-full"
            imageClassName="top-[-5rem] left-1/2 w-[82%]"
            contentClassName="justify-end px-[3.6rem] pb-[0.3rem] pt-[19.5rem] -translate-y-[2rem]"
          >
            <div className="flex h-full flex-col justify-between">
              <div>
                <p className="text-base text-white/60">
                  {featuredPlant.eyebrow}
                </p>

                <div className="mt-4 flex items-center justify-between gap-10">
                  <h2 className="whitespace-nowrap text-[2.7rem] leading-[0.92] text-white/80">
                    {featuredPlant.name}
                  </h2>

                  <button
                    className="translate-x-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white"
                    aria-label={`View ${featuredPlant.name}`}
                  >
                    <ChevronRight className="h-7 w-7" />
                  </button>
                </div>

                <OutlineButton className="mt-8 h-12 w-40 rounded-xl text-lg">
                  Buy Now
                </OutlineButton>
              </div>

              <div className="pt-[3rem] flex items-center justify-center gap-3">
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