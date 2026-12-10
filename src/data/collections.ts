import type { Collection } from "@/types";

export const collections: Collection[] = [
  {
    id: "women",
    name: "Women’s Collection",
    description: "Siluet lembut dan potongan presisi untuk keseharian hingga acara istimewa.",
    image: "/images/women.svg",
    className: "md:col-span-5",
  },
  {
    id: "men",
    name: "Men’s Collection",
    description: "Tailoring modern dengan material nyaman dan tegas.",
    image: "/images/men.svg",
    className: "md:col-span-4",
  },
  {
    id: "essential",
    name: "Essential Collection",
    description: "Pilar wardrobe yang timeless.",
    image: "/images/essential.svg",
    className: "md:col-span-3",
  },
  {
    id: "limited",
    name: "Limited Edition",
    description: "Rilisan terbatas dengan detail eksklusif, tersedia selama persediaan masih ada.",
    image: "/images/limited.svg",
    className: "md:col-span-12",
  },
];
