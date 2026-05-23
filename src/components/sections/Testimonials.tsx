import { reviews } from "@/data/plants";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Testimonials() {
  return (
    <section className="py-16 md:py-24">
      <SectionHeading>Customer Review</SectionHeading>

      <div className="mt-24 grid gap-10 md:grid-cols-3 md:gap-12">
        {reviews.map((review) => (
          <GlassCard
            key={review.name}
            className="min-h-[16rem] w-full max-w-[25rem] justify-self-center rounded-[3.4rem] px-9 py-10 md:min-h-[17rem]"
          >
            <div className="flex items-center gap-5">
              <img
                src={review.image}
                alt={review.name}
                className="h-14 w-14 shrink-0 rounded-full object-cover"
              />

              <div>
                <h3 className="text-2xl font-extrabold leading-none text-[#f2f4ef]">
                  {review.name}
                </h3>

                <p className="mt-1 text-xs tracking-[0.28em] text-yellow-300">
                  {"\u2605\u2605\u2605\u2605\u2605"}
                </p>
              </div>
            </div>

            <p className="mt-9 max-w-[20rem] text-base leading-[1.2] text-[#d9ded7]/76">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
            </p>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
