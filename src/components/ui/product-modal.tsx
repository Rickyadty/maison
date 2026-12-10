"use client";

import Image from "next/image";
import { X } from "lucide-react";
import type { Product } from "@/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { formatRupiah } from "@/lib/utils";
import { LinkButton } from "@/components/ui/button";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  if (!product) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Detail ${product.name}`}
      className="fixed inset-0 z-[60] grid place-items-center bg-black/55 p-5"
      onClick={onClose}
      onKeyDown={(event) => event.key === "Escape" && onClose()}
    >
      <div
        className="relative grid max-h-[90vh] w-full max-w-3xl overflow-auto bg-ivory md:grid-cols-2"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          autoFocus
          onClick={onClose}
          aria-label="Tutup detail produk"
          className="absolute top-3 right-3 z-10 cursor-pointer bg-ivory/80 p-1.5"
        >
          <X size={20} />
        </button>
        <div className="relative min-h-80 md:min-h-[26rem]">
          <Image src={product.image} alt={`${product.name} (foto placeholder)`} fill sizes="(min-width: 768px) 400px, 100vw" className="object-cover" />
        </div>
        <div className="p-8 md:p-10">
          <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-accent">{product.badge}</span>
          <h3 className="mt-2 font-display text-4xl leading-none">{product.name}</h3>
          <p className="mt-2 text-muted">{formatRupiah(product.price)}</p>
          <p className="my-5 text-muted">{product.description}</p>
          <p className="mb-6 text-sm">Warna: {product.colors.map((c) => c.name).join(", ")}</p>
          <LinkButton href={buildWhatsAppUrl(product)} target="_blank" rel="noopener noreferrer">
            Pesan Sekarang
          </LinkButton>
        </div>
      </div>
    </div>
  );
}
