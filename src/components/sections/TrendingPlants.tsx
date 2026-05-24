import { trendingPlants } from "@/data/plants";
import { CartButton, OutlineButton } from "@/components/ui/Controls";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TrendingPlants() {
  return (
    <section id="plants-type" className="py-12 md:py-16 lg:py-20">
      <SectionHeading>
        Our Trendy plants
      </SectionHeading>

      <div className="mt-16 space-y-12 md:mt-20 md:space-y-16 lg:space-y-20">
        {trendingPlants.map((plant, index) => {
          const imageFirst = index % 2 === 0;

          return (
            <GlassCard
              key={plant.name}
              className="relative min-h-[auto] overflow-visible rounded-[3rem] px-6 py-8 md:min-h-[22rem] md:rounded-[5.5rem] md:px-12 md:py-12 lg:px-20"
            >
              <div
                className={
                  imageFirst
                    ? "relative z-10 order-1 mb-8 md:absolute md:bottom-[-4.4rem] md:left-0 md:mb-0"
                    : "relative z-10 order-1 mb-8 md:absolute md:bottom-[-4.4rem] md:right-0 md:mb-0"
                }
              >
                <img
                  src={plant.image}
                  alt={plant.name}
                  className={
                    imageFirst
                      ? "mx-auto h-[18rem] w-auto max-w-full md:h-[30rem] lg:h-[34rem]"
                      : "mx-auto h-[16rem] w-auto max-w-full md:h-[28rem] lg:h-[33rem]"
                  }
                />
              </div>

              <div
                className={
                  imageFirst
                    ? "relative z-20 order-2 md:ml-[50%] md:pt-10"
                    : "relative z-20 order-2 md:max-w-[33rem] md:pt-10"
                }
              >
                <h3 className="text-[1.4rem] font-semibold leading-tight text-white md:text-[1.65rem] lg:text-[1.85rem]">
                  {plant.name}
                </h3>

                <p className="mt-3 max-w-full text-sm font-normal leading-snug text-white/82 md:mt-4 md:max-w-[31rem]">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                  sed do eiusmod tempor incididunt ut labore et dolore magna aliqua
                </p>

                <p className="mt-4 text-[1.5rem] font-semibold leading-none text-white md:mt-5 md:text-[1.9rem]">
                  {plant.price}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-4 md:mt-5 md:gap-5">
                  <OutlineButton className="h-11 min-w-[8rem] rounded-lg text-base md:min-w-40 md:text-lg">
                    Explore
                  </OutlineButton>

                  <CartButton className="h-11 w-11 rounded-lg" />
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </section>
  );
}