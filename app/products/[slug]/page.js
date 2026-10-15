"use client";

import { useEffect, useState } from "react";

import ProductDetails from "@/components/product/ProductDetails";
import ProductDetailsSkeleton from "@/components/product/ProductDetailsSkeleton";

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
                <ProductDetailsSkeleton />
            </main>
        );
    }

    if (notFound || !product) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-white px-6">
                <div className="text-center">
                    <h1 className="text-3xl font-black text-neutral-950">
                        Product Not Found
                    </h1>

                    <p className="mt-3 text-sm text-neutral-500">
                        The product you are looking for does not exist.
                    </p>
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