import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-primary"
});

export const metadata: Metadata = {
  title: "Discover Our Products | Modern Lifestyle Store",
  description:
    "Curated lifestyle essentials including bags, accessories, and apparel. Explore our product listing page with refined filters, fast search, and responsive design.",
  keywords: [
    "appscrip task",
    "product listing page",
    "bags",
    "next.js ssr",
    "ecommerce ui"
  ],
  openGraph: {
    title: "Discover Our Products",
    description:
      "Browse a handpicked collection of lifestyle products across categories with immersive imagery and curated filters.",
    url: "https://appscrip-task.local/plp",
    siteName: "Modern Lifestyle Store",
    images: [
      {
        url: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
        width: 1200,
        height: 630,
        alt: "Curated lifestyle essentials"
      }
    ],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    site: "@appscrip",
    creator: "@appscrip",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80"
    ],
    title: "Discover Our Products"
  },
  metadataBase: new URL("https://appscrip-task.local")
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Modern Lifestyle Store",
  url: "https://appscrip-task.local",
  logo: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
  sameAs: ["https://www.facebook.com/appscrip", "https://www.instagram.com/appscrip"]
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakarta.variable}>
      <body>
        {children}
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
      </body>
    </html>
  );
}

