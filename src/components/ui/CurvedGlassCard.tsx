import type { HTMLAttributes } from "react";
import { classNames } from "./classNames";

import cardShape from "@/assets/svgs/card-shape.svg";

interface CurvedGlassCardProps extends HTMLAttributes<HTMLElement> {
  image?: string;
  imageClassName?: string;

  shapeWrapperClassName?: string;
  shapeClassName?: string;

  contentWrapperClassName?: string;
  contentClassName?: string;
}

export function CurvedGlassCard({
  className,

  image,
  imageClassName,

  shapeWrapperClassName,
  shapeClassName,

  contentWrapperClassName,
  contentClassName,

  children,
  ...props
}: CurvedGlassCardProps) {
  return (
    <article
      className={classNames(
        "relative isolate overflow-visible",
        className,
      )}
      {...props}
    >
      {/* Background Shape */}
      <div
        className={classNames(
          "absolute",
          shapeWrapperClassName,
        )}
      >
        <img
          src={cardShape}
          alt=""
          className={classNames(
            "h-full w-full",
            shapeClassName,
          )}
        />
      </div>

      {/* Plant Image */}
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

      {/* Content Wrapper */}
      <div
        className={classNames(
          "relative z-20 h-full",
          contentWrapperClassName,
        )}
      >
        {/* Content */}
        <div className={contentClassName}>
          {children}
        </div>
      </div>
    </article>
  );
}