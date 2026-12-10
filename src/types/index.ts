export type ProductBadge = "Best Seller" | "New Arrival";

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  badge: ProductBadge;
  colors: ProductColor[];
  image: string;
  description: string;
}

export interface Collection {
  id: string;
  name: string;
  description: string;
  image: string;
  className: string;
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  rating: number;
  review: string;
}
