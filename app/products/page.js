"use client";

import { useMemo, useState } from "react";

import ProductGrid from "@/components/product/ProductGrid";
import ProductToolbar from "@/components/product/ProductToolbar";
import ProductFilters from "@/components/product/ProductFilters";
import { products } from "@/data/products";

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedPrice, setSelectedPrice] = useState("all");
  const [sortBy, setSortBy] = useState("featured");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {

      // Category filter
      const categoryMatch =
        selectedCategory === "All" ||
        product.category === selectedCategory;

      // Price filter
      const price = Number(product.price);

      let priceMatch = true;

      if (selectedPrice === "under-50") {
        priceMatch = price < 50;
      }

      if (selectedPrice === "50-100") {
        priceMatch = price >= 50 && price <= 100;
      }

      if (selectedPrice === "100-plus") {
        priceMatch = price > 100;
      }

      return categoryMatch && priceMatch;
    });
  }, [selectedCategory, selectedPrice]);

  const sortedProducts = useMemo(() => {
    const productsToSort = [...filteredProducts];

    if (sortBy === "price-low") {
      return productsToSort.sort(
        (a, b) => Number(a.price) - Number(b.price)
      );
    }

    if (sortBy === "price-high") {
      return productsToSort.sort(
        (a, b) => Number(b.price) - Number(a.price)
      );
    }

    if (sortBy === "rating") {
      return productsToSort.sort(
        (a, b) => b.reviews - a.reviews
      );
    }

    return productsToSort;
  }, [filteredProducts, sortBy]);

  return (
    <main className="min-h-screen bg-white">

      {/* Page Header */}
      <section className="border-b border-neutral-200 bg-neutral-50">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">

          <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-600">
            Explore Our Collection
          </p>

          <h1 className="mt-3 text-4xl font-black tracking-tight text-neutral-950 sm:text-5xl lg:text-6xl">
            Shop All Sports
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-6 text-neutral-500 sm:text-base">
            Discover premium equipment, apparel and accessories
            designed to help you perform at your best.
          </p>

        </div>
      </section>

      {/* Products */}
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">

        <div className="grid gap-8 lg:grid-cols-[240px_1fr]">

          {/* Filters */}
          <ProductFilters
            selectedCategory={selectedCategory}
            selectedPrice={selectedPrice}
            onCategoryChange={setSelectedCategory}
            onPriceChange={setSelectedPrice}
          />

          {/* Products */}
          <div>

            <ProductToolbar
              productCount={sortedProducts.length}
              sortBy={sortBy}
              onSortChange={setSortBy}
            />

            {sortedProducts.length > 0 ? (
              <ProductGrid products={sortedProducts} />
            ) : (
              <div className="flex min-h-[400px] items-center justify-center rounded-3xl border border-dashed border-neutral-300 bg-neutral-50">

                <div className="text-center">

                  <h2 className="text-xl font-black text-neutral-950">
                    No products found
                  </h2>

                  <p className="mt-2 text-sm text-neutral-500">
                    Try changing your category or price filter.
                  </p>

                </div>

              </div>
            )}

          </div>

        </div>

      </section>

    </main>
  );
}