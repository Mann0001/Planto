import type { ButtonHTMLAttributes } from "react";
import { ShoppingBag } from "lucide-react";
import { classNames } from "./classNames";

export function OutlineButton({ className, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={classNames(
        "inline-flex h-11 min-w-36 items-center justify-center rounded-lg border border-white/75 px-7 text-base font-medium text-white/78 transition hover:bg-white/10 hover:text-white",
        className,
      )}
      {...props}
    />
  );
}

export function CartButton({ className, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={classNames(
        "flex h-10 w-10 items-center justify-center rounded-lg border border-white/60 text-white/75 transition hover:bg-white/10 hover:text-white",
        className,
      )}
      aria-label="Add to cart"
      {...props}
    >
      <ShoppingBag className="h-5 w-5" />
    </button>
  );
}
