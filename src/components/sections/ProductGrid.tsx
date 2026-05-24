import { topSellingPlants } from "@/data/plants";

import { CurvedGlassCard } from "@/components/ui/CurvedGlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CartButton } from "@/components/ui/Controls";

export function ProductGrid() {
  return (
    <section id="more" className="py-12 md:py-16 lg:py-20 overflow-x-hidden">
      <SectionHeading>Our Top Selling</SectionHeading>

      <div className="mt-16 grid grid-cols-1 gap-6 sm:mt-20 lg:grid-cols-2 lg:gap-8 lg:mt-24 xl:grid-cols-3 xl:gap-10 w-full justify-items-center">
        {topSellingPlants.map((plant, index) => (
          <CurvedGlassCard
            key={`${plant.tone}-${index}`}
            image={plant.image}
            className="w-full max-w-[20rem]"
            imageClassName="top-[-4.8rem] left-1/2 w-[80%]"
            contentClassName="justify-end px-[2rem] pb-6 pt-[12rem]"
            minContentHeight="min-h-[30rem]"
          >
            <div className="flex h-full flex-col justify-between">
              <div>
                <h3 className="text-[1.8rem] font-normal leading-[0.92] text-white/80 sm:text-[2.2rem] md:text-[2.5rem]">
                  {plant.name}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-white/60 sm:mt-4 sm:text-base">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between sm:mt-8">
                <p className="text-xl font-medium tracking-wide text-white/78 sm:text-2xl">{plant.price}</p>

                <CartButton />
              </div>
            </div>
          </CurvedGlassCard>
        ))}
      </div>
    </section>
  );
}
