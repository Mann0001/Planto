import type { HTMLAttributes } from "react";
import { classNames } from "./classNames";

import cardShape from "@/assets/svgs/card-shape.svg";

interface CurvedGlassCardProps extends HTMLAttributes<HTMLElement> {
  image?: string;
  imageClassName?: string;

  contentClassName?: string;
  minContentHeight?: string;
}

export function CurvedGlassCard({
  className,

  image,
  imageClassName,

  contentClassName,
  minContentHeight = "min-h-[24rem]",

  children,
  ...props
}: CurvedGlassCardProps) {
  return (
    <article
      className={classNames(
        "relative isolate overflow-visible min-w-0",
        className,
      )}
      {...props}
    >
      {/* Decorative SVG Background - purely visual, scales with container */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src={cardShape}
          alt=""
          className="h-full w-full object-contain"
        />
      </div>

      {/* Floating Plant Image - can overflow the card */}
      {image && (
        <img
          src={image}
          alt=""
          className={classNames(
            "absolute left-1/2 top-0 z-10 -translate-x-1/2 object-contain",
            imageClassName,
          )}
        />
      )}

      {/* Responsive Content Container - normal flex/grid layout */}
      <div
        className={classNames(
          "relative z-20 flex flex-col",
          minContentHeight,
        )}
      >
        <div className={contentClassName}>
          {children}
        </div>
      </div>
    </article>
  );
}