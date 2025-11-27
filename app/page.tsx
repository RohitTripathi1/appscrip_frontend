import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Newsletter } from "@/components/Newsletter";
import { Footer } from "@/components/Footer";
import { ProductListing } from "@/components/ProductListing";
import { getFilterMeta, getProducts } from "@/lib/products";

export const revalidate = 600;

const makeProductSchema = (products: Awaited<ReturnType<typeof getProducts>>) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: products.map((product, index) => ({
    "@type": "ListItem",
    position: index + 1,
    url: `https://appscrip-task.local/products/${product.handle}`,
    name: product.title,
    image: product.image
  }))
});

export default async function Page() {
  const products = await getProducts();
  const filterMeta = getFilterMeta(products);
  const productSchema = makeProductSchema(products);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProductListing products={products} filterMeta={filterMeta} />
        <Newsletter />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
    </>
  );
}

