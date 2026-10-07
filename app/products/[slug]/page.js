"use client";

import { useEffect, useState } from "react";

import ProductDetails from "@/components/product/ProductDetails";
import { getProductBySlug } from "@/lib/api/products";

export default function ProductDetailsPage({ params }) {
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setIsLoading(true);
        setNotFound(false);

        const { slug } = await params;

        const response = await getProductBySlug(slug);

        if (!response?.data) {
          setNotFound(true);
          return;
        }

        setProduct(response.data);
      } catch (error) {
        console.error(
          "Failed to fetch product:",
          error
        );

        setNotFound(true);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [params]);

  if (isLoading) {
    return (
      <main className="min-h-screen bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="h-[500px] animate-pulse rounded-3xl bg-neutral-100" />

            <div className="space-y-5">
              <div className="h-6 w-32 animate-pulse rounded bg-neutral-100" />

              <div className="h-12 w-3/4 animate-pulse rounded bg-neutral-100" />

              <div className="h-8 w-40 animate-pulse rounded bg-neutral-100" />

              <div className="h-24 w-full animate-pulse rounded bg-neutral-100" />

              <div className="h-12 w-full animate-pulse rounded bg-neutral-100" />
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (notFound || !product) {
    return (
      <main className="min-h-screen bg-white">
        <div className="flex min-h-[60vh] items-center justify-center px-6">
          <div className="text-center">
            <h1 className="text-3xl font-black text-neutral-950">
              Product Not Found
            </h1>

            <p className="mt-3 text-sm text-neutral-500">
              The product you are looking for does not
              exist or is no longer available.
            </p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white">
      <ProductDetails product={product} />
    </main>
  );
}