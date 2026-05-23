import { trendingPlants } from "@/data/plants";
import { CartButton, OutlineButton } from "@/components/ui/Controls";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TrendingPlants() {
  return (
    <section id="plants-type" className="py-16 md:py-20">
      <SectionHeading>
        Our Trendy plants
      </SectionHeading>

      <div className="mt-24 space-y-16">
        {trendingPlants.map((plant, index) => {
          const imageFirst = index % 2 === 0;

          return (
            <GlassCard
              key={plant.name}
              className="relative min-h-[22rem] overflow-visible rounded-[5.5rem] px-8 py-12 md:h-[22rem] md:px-20"
            >
              <div
                className={
                  imageFirst
                    ? "relative z-10 md:absolute md:bottom-[-4.4rem] md:left-0"
                    : "relative z-10 md:absolute md:bottom-[-4.4rem] md:right-0"
                }
              >
                <img
                  src={plant.image}
                  alt={plant.name}
                  className={
                    imageFirst
                      ? "mx-auto h-[30rem] w-auto md:h-[34rem]"
                      : "mx-auto h-[28rem] w-auto md:h-[33rem]"
                  }
                />
              </div>

              <div
                className={
                  imageFirst
                    ? "relative z-20 md:ml-[50%] md:pt-10"
                    : "relative z-20 md:max-w-[33rem] md:pt-10"
                }
              >
                <h3 className="text-[1.65rem] font-semibold leading-tight text-white md:text-[1.85rem]">
                  {plant.name}
                </h3>

                <p className="mt-4 max-w-[31rem] text-sm font-normal leading-snug text-white/82">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                  sed do eiusmod tempor incididunt ut labore et dolore magna aliqua
                </p>

                <p className="mt-5 text-[1.9rem] font-semibold leading-none text-white">
                  {plant.price}
                </p>

                <div className="mt-5 flex items-center gap-5">
                  <OutlineButton className="h-11 min-w-40 rounded-lg text-lg">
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