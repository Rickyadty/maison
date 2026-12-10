import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Variant = "solid" | "ghost" | "accent";

const base =
  "inline-block cursor-pointer border px-7 py-3.5 text-center text-xs font-medium uppercase tracking-[0.18em] transition-colors duration-300";

const variants: Record<Variant, string> = {
  solid: "border-primary bg-primary text-ivory hover:border-accent hover:bg-accent",
  ghost: "border-ink bg-transparent text-ink hover:bg-ink hover:text-ivory",
  accent: "border-accent bg-accent text-primary hover:bg-ivory hover:border-ivory",
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant };
type LinkButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant };

export function Button({ variant = "solid", className, ...props }: ButtonProps) {
  return <button className={cn(base, variants[variant], className)} {...props} />;
}

export function LinkButton({ variant = "solid", className, ...props }: LinkButtonProps) {
  return <a className={cn(base, variants[variant], className)} {...props} />;
}
