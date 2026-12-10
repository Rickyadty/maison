import type { Product } from "@/types";

export const products: Product[] = [
  {
    id: "elise-linen-blazer",
    name: "Élise Linen Blazer",
    price: 459000,
    badge: "Best Seller",
    colors: [
      { name: "Champagne", hex: "#B69A75" },
      { name: "Charcoal", hex: "#171512" },
      { name: "Ivory", hex: "#F4F0E9" },
    ],
    image: "/images/p1.svg",
    description: "Blazer linen dengan potongan ringan yang jatuh dengan anggun, cocok untuk kantor maupun acara santai.",
  },
  {
    id: "maison-classic-shirt",
    name: "Maison Classic Shirt",
    price: 289000,
    badge: "New Arrival",
    colors: [
      { name: "Ivory", hex: "#F4F0E9" },
      { name: "Stone", hex: "#82796F" },
    ],
    image: "/images/p2.svg",
    description: "Kemeja klasik berbahan lembut dengan detail kerah yang rapi, mudah dipadukan.",
  },
  {
    id: "celeste-pleated-skirt",
    name: "Celeste Pleated Skirt",
    price: 329000,
    badge: "Best Seller",
    colors: [
      { name: "Charcoal", hex: "#171512" },
      { name: "Champagne", hex: "#B69A75" },
    ],
    image: "/images/p3.svg",
    description: "Rok plisket dengan gerak yang halus dan elegan sepanjang hari.",
  },
  {
    id: "noir-tailored-pants",
    name: "Noir Tailored Pants",
    price: 379000,
    badge: "New Arrival",
    colors: [
      { name: "Charcoal", hex: "#171512" },
      { name: "Stone", hex: "#82796F" },
    ],
    image: "/images/p4.svg",
    description: "Celana tailored dengan siluet lurus yang rapi dan nyaman dipakai.",
  },
];
