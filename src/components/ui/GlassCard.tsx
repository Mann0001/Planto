import type { HTMLAttributes } from "react";
import { classNames } from "./classNames";

export function GlassCard({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return (
    <article
      className={classNames(
        "border border-[var(--border)] bg-[var(--glass)] shadow-[0_24px_64px_rgba(0,0,0,0.28)] backdrop-blur-lg",
        className,
      )}
      {...props}
    />
  );
}
