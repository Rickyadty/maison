"use client";

import Image from "next/image";
import type { Product } from "@/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { formatRupiah } from "@/lib/utils";
import { LinkButton } from "@/components/ui/button";

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
}

export function ProductCard({ product, onSelect }: ProductCardProps) {
  return (
    <article className="group">
      <button
        type="button"
        onClick={() => onSelect(product)}
        aria-label={`Lihat detail ${product.name}`}
        className="relative block aspect-[3/4] w-full cursor-pointer overflow-hidden bg-ink/10"
      >
        <Image
          src={product.image}
          alt={`${product.name} (foto placeholder)`}
          fill
          sizes="(min-width: 1024px) 25vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 bg-ivory px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-ink">
          {product.badge}
        </span>
        <span className="absolute inset-0 bg-primary/0 transition-colors duration-500 group-hover:bg-primary/15" />
      </button>
      <h3 className="mt-4 font-display text-xl leading-tight md:text-2xl">{product.name}</h3>
      <p className="text-sm text-muted">{formatRupiah(product.price)}</p>
      <ul className="my-2.5 flex gap-1.5" aria-label="Pilihan warna">
        {product.colors.map((color) => (
          <li
            key={color.name}
            title={color.name}
            className="size-3 rounded-full border border-ink/20"
            style={{ backgroundColor: color.hex }}
          />
        ))}
      </ul>
      <LinkButton href={buildWhatsAppUrl(product)} target="_blank" rel="noopener noreferrer" className="w-full !py-3">
        Pesan Sekarang
      </LinkButton>
    </article>
  );
}
