import type { Product } from "@/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { LinkButton } from "@/components/ui/button";

export function WhatsAppButton({ product, className }: { product: Product; className?: string }) {
  return (
    <LinkButton href={buildWhatsAppUrl(product)} target="_blank" rel="noopener noreferrer" className={className}>
      Pesan Sekarang
    </LinkButton>
  );
}
