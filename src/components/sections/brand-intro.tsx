import Image from "next/image";
import { LinkButton } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function BrandIntro() {
  return (
    <section id="tentang" className="mx-auto max-w-7xl px-6 py-24">
      <div className="grid items-center gap-12 md:grid-cols-2 md:gap-20">
        <Reveal>
          <div className="relative aspect-[10/11]">
            <Image
              src="/images/atelier.svg"
              alt="Suasana atelier MAISON ÉLÉGANCE (placeholder)"
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        <Reveal>
          <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-accent">Tentang Kami</span>
          <h2 className="mt-3 font-display text-4xl leading-none font-medium md:text-6xl">
            Lebih dari Sekadar Berpakaian.
          </h2>
          <p className="mt-6 mb-8 max-w-lg text-muted">
            MAISON ÉLÉGANCE hadir untuk menghadirkan pengalaman berpakaian yang mengutamakan kualitas, kenyamanan,
            dan estetika. Setiap koleksi dirancang untuk menemani berbagai momen dengan gaya yang tetap relevan
            sepanjang waktu.
          </p>
          <LinkButton href="#kontak" variant="ghost">Kunjungi Butik</LinkButton>
        </Reveal>
      </div>
    </section>
  );
}
