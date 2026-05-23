import type { ButtonHTMLAttributes } from "react";
import { ShoppingBag } from "lucide-react";
import { classNames } from "./classNames";

export function OutlineButton({ className, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={classNames(
        "inline-flex h-11 min-w-36 items-center justify-center rounded-lg border border-[rgba(217,222,215,0.84)] px-7 text-base font-medium text-[#e2e6df]/85 transition hover:border-primary hover:bg-primary/10 hover:text-[#f4f7f1]",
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
        "flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(217,222,215,0.62)] text-[#e2e6df]/80 transition hover:border-primary hover:bg-primary/10 hover:text-[#f4f7f1]",
        className,
      )}
      aria-label="Add to cart"
      {...props}
    >
      <ShoppingBag className="h-5 w-5" />
    </button>
  );
}
