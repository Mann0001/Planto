import { Play } from "lucide-react";

import { featuredPlant } from "@/data/plants";

import { GlassCard } from "@/components/ui/GlassCard";
import { OutlineButton } from "@/components/ui/Controls";
import { CurvedGlassCard } from "@/components/ui/CurvedGlassCard";
import profile1 from "@/assets/svgs/profilePic/profile1.jpg";

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-30">
      <div className="grid w-full grid-cols-[1.05fr_0.95fr] items-center gap-12">
        {/* LEFT */}
        <div className="flex min-h-[44rem] flex-col justify-start pt-28">
          <div className="max-w-[46rem]">
            <h1 className="max-w-[44rem] text-[5.9rem] font-extrabold leading-[0.9] tracking-[-0.06em] text-white/78 lg:text-[6.2rem] xl:text-[6.6rem]">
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

          <GlassCard className="mt-20 w-[17rem] rounded-[2rem] p-6 lg:mt-24">
            <div className="flex items-center gap-4">
              <img
                src={profile1}
                alt="Profile"
                className="h-12 w-12 rounded-full object-cover"
              />

              <div>
                <p className="text-base font-medium text-white/84">alena Patel</p>

                <p className="mt-1 text-xs tracking-[0.3em] text-yellow-300">★★★★★</p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-white/60">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
              incididunt...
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
            contentClassName="justify-end px-[3.6rem] pb-9 pt-[19.5rem] -translate-y-[2.5rem]"
          >
            <div className="flex h-full flex-col justify-between">
              <div>
                <p className="text-base text-white/60">{featuredPlant.eyebrow}</p>

                <h2 className="mt-4 max-w-[12rem] text-[2.7rem] leading-[0.92] text-white/80">
                  {featuredPlant.name}
                </h2>

                <OutlineButton className="mt-8 h-12 w-40 rounded-xl text-lg">Buy Now</OutlineButton>
              </div>

              <div className="flex items-center justify-center gap-3">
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
