export type Product = {
  id: number;
  title: string;
  handle: string;
  price: number;
  originalPrice?: number;
  category: string;
  collection?: string;
  image: string;
  imageAlt: string;
  description: string;
  rating: number;
  totalReviews: number;
  stockStatus: "in_stock" | "limited" | "sold_out";
  color: string;
  tags: string[];
};

export type FilterState = {
  categories: string[];
  colors: string[];
  availability: string[];
  price: string;
};

