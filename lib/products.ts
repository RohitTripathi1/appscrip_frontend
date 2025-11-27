import fallbackProducts from "@/data/fallback-products.json";
import type { Product } from "@/types/product";

const API_URL = "https://fakestoreapi.com/products?limit=12";

type ApiProduct = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating?: {
    rate: number;
    count: number;
  };
};

const normalizeProduct = (product: ApiProduct): Product => {
  const handle = product.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");

  return {
    id: product.id,
    title: product.title,
    handle,
    price: Math.round(product.price),
    originalPrice: Math.round(product.price * 1.15),
    category: product.category,
    collection: "Featured",
    image: product.image,
    imageAlt: `${product.title} product photo`,
    description: product.description,
    rating: product?.rating?.rate ?? 4.4,
    totalReviews: product?.rating?.count ?? 40,
    stockStatus: "in_stock",
    color: "neutral",
    tags: [product.category]
  };
};

export async function getProducts(): Promise<Product[]> {
  try {
    const response = await fetch(API_URL, {
      next: { revalidate: 600 },
      headers: {
        "Content-Type": "application/json"
      }
    });

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    const rawProducts = (await response.json()) as ApiProduct[];
    return rawProducts.map(normalizeProduct);
  } catch (error) {
    console.warn("Falling back to local product data", error);
    return fallbackProducts as unknown as Product[];
  }
}

export const getFilterMeta = (products: Product[]) => {
  const categories = Array.from(new Set(products.map((product) => product.category)));
  const colors = Array.from(new Set(products.map((product) => product.color)));
  const availability = Array.from(
    new Set(products.map((product) => product.stockStatus))
  );

  return { categories, colors, availability };
};

