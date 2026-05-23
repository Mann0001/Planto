import { topSellingPlants } from "@/data/plants";

import { CurvedGlassCard } from "@/components/ui/CurvedGlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CartButton } from "@/components/ui/Controls";

export function ProductGrid() {
  return (
    <section id="more" className="py-16 md:py-20">
      <SectionHeading>Our Top Selling</SectionHeading>

      <div className="mt-24 grid justify-items-center gap-x-10 gap-y-24 sm:grid-cols-2 lg:grid-cols-3">
        {topSellingPlants.map((plant, index) => (
          <CurvedGlassCard
            key={`${plant.tone}-${index}`}
            image={plant.image}
            className="aspect-[0.79] w-[26rem]"
            shapeWrapperClassName="inset-x-0 top-[1.2rem] h-[97%]"
            shapeClassName="h-full w-full"
            imageClassName="top-[-4.8rem] left-1/2 w-[80%]"
            contentClassName="justify-end px-[3rem] pb-8 pt-[18rem]"
          >
            <div className="flex h-full flex-col justify-between">
              <div>
                <h3 className="text-[2.5rem] font-normal leading-[0.92] text-white/80">
                  {plant.name}
                </h3>

                <p className="mt-5 text-base leading-relaxed text-white/60">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between">
                <p className="text-2xl font-medium tracking-wide text-white/78">{plant.price}</p>

                <CartButton />
              </div>
            </div>
          </CurvedGlassCard>
        ))}
      </div>
    </section>
  );
}
