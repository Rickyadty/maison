import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  className?: string;
  light?: boolean;
}

export function SectionHeading({ eyebrow, title, className, light }: SectionHeadingProps) {
  return (
    <div className={cn("mb-14 text-center", className)}>
      {eyebrow && (
        <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-accent">{eyebrow}</span>
      )}
      <h2
        className={cn(
          "mt-3 font-display text-4xl leading-none font-medium md:text-6xl",
          light ? "text-ivory" : "text-ink",
        )}
      >
        {title}
      </h2>
    </div>
  );
}
