import type { HTMLAttributes } from "react";
import { classNames } from "./classNames";

export function GlassCard({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return (
    <article
      className={classNames(
        "border border-white/12 bg-white/[0.048] shadow-[0_24px_64px_rgba(0,0,0,0.2)] backdrop-blur-lg",
        className,
      )}
      {...props}
    />
  );
}
