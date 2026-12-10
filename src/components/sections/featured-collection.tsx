import Image from "next/image";
import { collections } from "@/data/collections";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export function FeaturedCollection() {
  return (
    <section id="koleksi" className="mx-auto max-w-7xl px-6 pb-24">
      <SectionHeading eyebrow="Koleksi" title="Pilihan Koleksi Kami" />
      <div className="grid gap-5 md:grid-cols-12">
        {collections.map((item) => (
          <Reveal key={item.id} className={cn("flex flex-col gap-3", item.className)}>
            <div className={cn("relative min-h-72 flex-1", item.id === "limited" && "md:min-h-56")}>
              <Image
                src={item.image}
                alt={`${item.name} (foto placeholder)`}
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <h3 className="font-display text-3xl">{item.name}</h3>
            <p className="text-sm text-muted">{item.description}</p>
            <a
              href="#favorit"
              className="self-start border-b border-accent pb-0.5 text-[11px] uppercase tracking-[0.2em]"
            >
              Eksplorasi
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
