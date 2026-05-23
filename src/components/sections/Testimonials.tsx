import { reviews } from "@/data/plants";
import { CurvedGlassCard } from "@/components/ui/CurvedGlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Testimonials() {
  return (
    <section className="py-16 md:py-24">
      <SectionHeading>Customer Review</SectionHeading>

      <div className="mt-24 grid gap-10 md:grid-cols-3 md:gap-12">
        {reviews.map((review) => (
          <CurvedGlassCard
            key={review.name}
            className="h-[38rem] w-[24rem] justify-self-center"
            shapeWrapperClassName="left-1/2 top-[3rem] h-[100%] w-[88%] -translate-x-1/2"
            shapeClassName="block h-full w-full object-fill"
            contentWrapperClassName="flex h-full items-center justify-center"
            contentClassName="w-[80%] px-6"
          >
            <div className="flex flex-col">
              <div className="flex items-center gap-4">
                <img
                  src={review.image}
                  alt={review.name}
                  className="h-12 w-12 shrink-0 rounded-full object-cover"
                />

                <div>
                  <h3 className="text-[2rem] font-normal leading-none text-white/82">
                    {review.name}
                  </h3>

                  <p className="mt-1 text-xs tracking-[0.28em] text-yellow-300">★★★★★</p>
                </div>
              </div>

              <p className="mt-8 max-w-[16rem] text-base leading-[1.45] text-white/66">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
              </p>
            </div>
          </CurvedGlassCard>
        ))}
      </div>
    </section>
  );
}
