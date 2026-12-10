import Image from "next/image";
import { LinkButton } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function HeroSection() {
  return (
    <section id="beranda">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 pt-10 pb-20 md:grid-cols-[1.05fr_1fr] md:gap-14 md:pt-16 md:pb-24">
        <Reveal>
          <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-accent">
            The New Collection — 2026
          </span>
          <h1 className="mt-5 mb-6 font-display text-6xl leading-[0.95] font-medium md:text-8xl">
            Keanggunan yang <em className="text-accent">Melampaui</em> Tren.
          </h1>
          <p className="mb-9 max-w-md text-muted">
            Temukan koleksi fashion pilihan dengan perpaduan desain timeless, material berkualitas, dan sentuhan
            elegan untuk setiap momen.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <LinkButton href="#koleksi">Jelajahi Koleksi</LinkButton>
            <LinkButton href="#tentang" variant="ghost">Tentang Brand Kami</LinkButton>
          </div>
        </Reveal>
        <Reveal>
          <div className="relative pb-10 pl-6 md:pl-10">
            <div className="relative aspect-[4/5]">
              <Image
                src="/images/hero.svg"
                alt="Foto editorial koleksi 2026 (placeholder)"
                fill
                priority
                sizes="(min-width: 768px) 45vw, 90vw"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-0 left-0 size-2/5 border-8 border-ivory bg-accent/60" aria-hidden />
            <span
              aria-hidden
              className="absolute top-8 -right-1 text-[10px] tracking-[0.3em] text-muted [writing-mode:vertical-rl]"
            >
              MAISON — EST. 2026
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
