import { Star } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-24">
      <SectionHeading eyebrow="Testimoni" title="Cerita dari Pelanggan Kami" />
      <div className="grid gap-6 lg:grid-cols-3">
        {testimonials.map((item) => (
          <Reveal key={item.id} className="border border-ink/10 bg-surface p-9">
            <div className="mb-4 flex gap-1 text-accent" role="img" aria-label={`${item.rating} dari 5 bintang`}>
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} size={16} fill={i < item.rating ? "currentColor" : "none"} />
              ))}
            </div>
            <p className="mb-5 font-display text-2xl leading-snug">{item.review}</p>
            <p className="text-[11px] uppercase tracking-[0.18em] text-muted">
              {item.name} — {item.city}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
