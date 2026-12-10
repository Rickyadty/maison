import Image from "next/image";
import { LinkButton } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function EditorialCampaign() {
  return (
    <section className="relative grid min-h-[520px] place-items-center overflow-hidden bg-primary px-6 py-20 text-center text-ivory">
      <Image
        src="/images/campaign.svg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-70"
      />
      <Reveal className="relative z-10 max-w-2xl">
        <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-accent">Editorial Campaign</span>
        <h2 className="mt-4 mb-5 font-display text-5xl leading-none font-normal italic md:text-8xl">
          Style is a Reflection of You.
        </h2>
        <p className="mb-8 text-ivory/75">
          Temukan karakter dan kepercayaan dirimu melalui koleksi yang dirancang dengan detail dan karakter.
        </p>
        <LinkButton href="#favorit" variant="accent">Temukan Gayamu</LinkButton>
      </Reveal>
    </section>
  );
}
