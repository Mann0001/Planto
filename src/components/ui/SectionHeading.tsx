import { classNames } from "./classNames";

type SectionHeadingProps = {
  children: string;
  className?: string;
};

export function SectionHeading({ children, className }: SectionHeadingProps) {
  return (
    <div className={classNames("flex justify-center", className)}>
      <h2 className="section-heading text-center text-3xl font-extrabold tracking-normal text-[#f3f5ef] md:text-4xl">
        {children}
      </h2>
    </div>
  );
}
