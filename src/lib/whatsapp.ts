import type { Product } from "@/types";
import { siteConfig } from "@/lib/site-config";
import { formatRupiah } from "@/lib/utils";

export function buildWhatsAppUrl(product: Product): string {
  const message = `Halo ${siteConfig.name}, saya tertarik untuk memesan ${product.name} dengan harga ${formatRupiah(product.price)}. Apakah produk ini masih tersedia?`;
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
