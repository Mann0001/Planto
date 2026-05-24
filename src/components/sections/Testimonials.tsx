import { reviews } from "@/data/plants";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Testimonials() {
  return (
    <section className="py-12 md:py-16 lg:py-24">
      <SectionHeading>Customer Review</SectionHeading>

      <div className="mt-16 grid gap-8 md:mt-20 md:grid-cols-2 md:gap-10 lg:grid-cols-3 lg:gap-12">
        {reviews.map((review) => (
          <GlassCard
            key={review.name}
            className="min-h-[auto] w-full max-w-full justify-self-center rounded-[2.5rem] px-6 py-8 md:min-h-[16rem] md:max-w-[25rem] md:rounded-[3.4rem] md:px-9 md:py-10 lg:min-h-[17rem]"
          >
            <div className="flex items-center gap-4">
              <img
                src={review.image}
                alt={review.name}
                className="h-12 w-12 shrink-0 rounded-full object-cover sm:h-14 sm:w-14"
              />

              <div className="min-w-0 flex-1">
                <h3 className="text-xl font-extrabold leading-none text-[#f2f4ef] sm:text-2xl">
                  {review.name}
                </h3>

                <p className="mt-1 text-xs tracking-[0.28em] text-yellow-300">
                  {"\u2605\u2605\u2605\u2605\u2605"}
                </p>
              </div>
            </div>

            <p className="mt-6 max-w-full text-sm leading-[1.2] text-[#d9ded7]/76 sm:mt-9 sm:max-w-[20rem] sm:text-base">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
            </p>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
