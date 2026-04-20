import type { Metadata } from "next";
import "@/styles/globals.css";
import product from "@/data/product.json";

export const metadata: Metadata = {
  title: `${product.product_name} — ${product.tagline}`,
  description: product.description,
  keywords: [
    product.product_name,
    product.category,
    "liver supplement",
    "ayurvedic liver support",
    "liver detox",
    "herbal supplement",
    ...product.ingredients.map((i) => i.name),
  ],
  openGraph: {
    title: `${product.product_name} — ${product.tagline}`,
    description: product.description,
    type: "website",
    url: product.contact_details.website,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
