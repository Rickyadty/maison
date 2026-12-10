"use client";

import { useState } from "react";
import { products } from "@/data/products";
import type { Product } from "@/types";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductCard } from "@/components/ui/product-card";
import { ProductModal } from "@/components/ui/product-modal";
import { Reveal } from "@/components/ui/reveal";

export function BestSellers() {
  const [selected, setSelected] = useState<Product | null>(null);

  return (
    <section id="favorit" className="mx-auto max-w-7xl px-6 pb-24">
      <SectionHeading eyebrow="Best Seller" title="Koleksi Favorit" />
      <Reveal>
        <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4 lg:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onSelect={setSelected} />
          ))}
        </div>
      </Reveal>
      <ProductModal product={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
