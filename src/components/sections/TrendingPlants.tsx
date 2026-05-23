import { trendingPlants } from "@/data/plants";
import { CartButton, OutlineButton } from "@/components/ui/Controls";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TrendingPlants() {
  return (
    <section id="plants-type" className="py-16 md:py-20">
      <SectionHeading>Our Trendy plants</SectionHeading>

      <div className="mt-[7rem] space-y-20">
        {trendingPlants.map((plant, index) => {
          const imageFirst = index % 2 === 0;

          return (
            <GlassCard
              key={plant.name}
              className="relative grid min-h-80 items-center gap-8 overflow-visible rounded-[4rem] px-8 py-12 md:grid-cols-2 md:px-20"
            >
              <div className={imageFirst ? "md:order-1" : "md:order-2"}>
                <img
                  src={plant.image}
                  alt={plant.name}
                  className={
                    imageFirst
                      ? "-mt-28 md:-ml-16 h-[24rem] w-auto"
                      : "-mb-16 md:ml-auto md:-mr-8 h-[24rem] w-auto"
                  }
                />
              </div>

              <div className={imageFirst ? "md:order-2" : "md:order-1"}>
                <h3 className="text-2xl font-extrabold tracking-normal text-white md:text-3xl">
                  {plant.name}
                </h3>

                <p className="mt-4 max-w-xl text-sm font-semibold leading-snug text-white/82">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                  incididunt ut labore et dolore magna aliqua
                </p>

                <p className="mt-5 text-3xl font-extrabold text-white">{plant.price}</p>

                <div className="mt-5 flex items-center gap-5">
                  <OutlineButton>Explore</OutlineButton>
                  <CartButton />
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </section>
  );
}
