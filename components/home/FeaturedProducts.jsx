"use client";

import Link from "next/link";
import { ArrowRightOutlined } from "@ant-design/icons";

import ProductCard from "@/components/product/ProductCard";

const featuredProducts = [
  {
    id: 1,
    name: "Pro Match Football",
    slug: "pro-match-football",
    category: "Football",
    shortName: "F",
    price: "49.99",
    oldPrice: "59.99",
    discount: 17,
    reviews: 128,
  },
  {
    id: 2,
    name: "Elite Cricket Bat",
    slug: "elite-cricket-bat",
    category: "Cricket",
    shortName: "C",
    price: "89.99",
    oldPrice: "109.99",
    discount: 18,
    reviews: 96,
  },
  {
    id: 3,
    name: "Velocity Running Shoes",
    slug: "velocity-running-shoes",
    category: "Running",
    shortName: "R",
    price: "69.99",
    oldPrice: "84.99",
    discount: 18,
    reviews: 214,
  },
  {
    id: 4,
    name: "Pro Basketball Elite",
    slug: "pro-basketball-elite",
    category: "Basketball",
    shortName: "B",
    price: "39.99",
    oldPrice: "49.99",
    discount: 20,
    reviews: 87,
  },
];

export default function FeaturedProducts() {
  return (
    <section className="bg-neutral-50 py-20 sm:py-24">

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

          <div>

            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-green-600">
              Handpicked For You
            </p>

            <h2 className="text-3xl font-black tracking-tight text-neutral-950 sm:text-4xl lg:text-5xl">
              Featured Products
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-neutral-500 sm:text-base">
              Discover some of our most popular sports equipment
              selected for performance and quality.
            </p>

          </div>

          <Link
            href="/products"
            className="group inline-flex items-center gap-2 text-sm font-bold text-neutral-900 transition-colors hover:text-green-600"
          >
            View All Products

            <ArrowRightOutlined className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-6">

          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>

      </div>

    </section>
  );
}