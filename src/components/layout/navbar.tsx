import { Search, ShoppingBag } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { MobileMenu } from "@/components/layout/mobile-menu";

export const navLinks = [
  { label: "Beranda", href: "#beranda" },
  { label: "Koleksi", href: "#koleksi" },
  { label: "Tentang Kami", href: "#tentang" },
  { label: "Kontak", href: "#kontak" },
] as const;

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-ink/10 bg-ivory/90 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-6">
        <a href="#beranda" className="font-display text-xl font-semibold tracking-[0.22em]" aria-label={siteConfig.name}>
          {siteConfig.name}
        </a>
        <nav aria-label="Navigasi utama" className="hidden gap-9 text-xs uppercase tracking-[0.18em] md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-accent">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-5">
          <a href="#favorit" aria-label="Cari produk" className="hidden md:block">
            <Search size={19} />
          </a>
          <a href="#favorit" aria-label="Lihat produk untuk dipesan" className="hidden md:block">
            <ShoppingBag size={19} />
          </a>
          <MobileMenu links={navLinks} />
        </div>
      </div>
    </header>
  );
}
