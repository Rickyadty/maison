import { siteConfig } from "@/lib/site-config";
import { navLinks } from "@/components/layout/navbar";

export function Footer() {
  return (
    <footer id="kontak" className="mx-auto max-w-7xl px-6 pt-16 pb-8 text-sm">
      <div className="mb-12 grid gap-10 md:grid-cols-[1.6fr_1fr_1fr_1.3fr]">
        <div>
          <p className="mb-3 font-display text-xl font-semibold tracking-[0.22em]">{siteConfig.name}</p>
          <p className="max-w-xs text-muted">{siteConfig.tagline} Butik fashion premium dengan koleksi timeless.</p>
        </div>
        <FooterColumn title="Navigasi">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </FooterColumn>
        <FooterColumn title="Sosial">
          <li><a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
          <li><a href={siteConfig.tiktok} target="_blank" rel="noopener noreferrer">TikTok</a></li>
        </FooterColumn>
        <FooterColumn title="Kontak">
          <li>{siteConfig.address}</li>
          <li>{siteConfig.phone}</li>
          <li>{siteConfig.email}</li>
        </FooterColumn>
      </div>
      <p className="border-t border-ink/10 pt-6 text-xs text-muted">
        © 2026 {siteConfig.name}. Seluruh hak cipta dilindungi.
      </p>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="mb-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-accent">{title}</h4>
      <ul className="space-y-1.5 text-muted">{children}</ul>
    </div>
  );
}
