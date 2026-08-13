import { notFound } from "next/navigation";

import { products } from "@/data/products";
import ProductDetails from "@/components/product/ProductDetails";
export default async function ProductDetailsPage({ params }) {
  const { slug } = await params;

  const product = products.find(
    (item) => item.slug === slug
  );

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">
      <ProductDetails product={product} />
    </main>
  );
}