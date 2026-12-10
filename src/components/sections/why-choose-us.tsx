import { Gem, HeartHandshake, Scissors, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const reasons = [
  { icon: Gem, title: "Material Berkualitas", text: "Pemilihan material yang nyaman dan berkualitas." },
  { icon: Sparkles, title: "Desain Eksklusif", text: "Koleksi dengan karakter elegan dan timeless." },
  { icon: Scissors, title: "Detail Terbaik", text: "Memperhatikan setiap detail dalam proses produksi." },
  { icon: HeartHandshake, title: "Pelayanan Personal", text: "Memberikan pengalaman belanja yang nyaman." },
] as const;

export function WhyChooseUs() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading eyebrow="Keunggulan" title="Mengapa Memilih Kami?" />
      <Reveal>
        <div className="grid border-t border-ink/10 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ icon: Icon, title, text }) => (
            <div key={title} className="border-b border-ink/10 p-8 lg:border-r lg:border-b-0 lg:last:border-r-0">
              <Icon size={28} strokeWidth={1.25} className="text-accent" aria-hidden />
              <h3 className="mt-4 mb-2 font-display text-2xl">{title}</h3>
              <p className="text-sm text-muted">{text}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
