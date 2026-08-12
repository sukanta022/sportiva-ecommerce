"use client";

import Link from "next/link";
import { ArrowRightOutlined } from "@ant-design/icons";

import ProductCard from "@/components/product/ProductCard";

const bestSellingProducts = [
  {
    id: 101,
    name: "Elite Pro Cricket Bat",
    slug: "elite-pro-cricket-bat",
    category: "Cricket",
    shortName: "C",
    price: "119.99",
    oldPrice: "139.99",
    discount: 14,
    reviews: 342,
  },
  {
    id: 102,
    name: "SpeedX Football Boots",
    slug: "speedx-football-boots",
    category: "Football",
    shortName: "F",
    price: "79.99",
    oldPrice: "99.99",
    discount: 20,
    reviews: 286,
  },
  {
    id: 103,
    name: "Pro Performance Basketball",
    slug: "pro-performance-basketball",
    category: "Basketball",
    shortName: "B",
    price: "44.99",
    oldPrice: "54.99",
    discount: 18,
    reviews: 178,
  },
  {
    id: 104,
    name: "Velocity Running Shoes",
    slug: "velocity-running-shoes",
    category: "Running",
    shortName: "R",
    price: "74.99",
    oldPrice: "89.99",
    discount: 17,
    reviews: 421,
  },
];

export default function BestSellers() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-green-600">
              Customer Favorites
            </p>

            <h2 className="text-3xl font-black tracking-tight text-neutral-950 sm:text-4xl lg:text-5xl">
              Best Sellers
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-neutral-500 sm:text-base">
              The gear our customers keep coming back for.
              Trusted by athletes across every game.
            </p>
          </div>

          <Link
            href="/products?sort=best-selling"
            className="group inline-flex items-center gap-2 text-sm font-bold text-neutral-900 transition-colors hover:text-green-600"
          >
            View All

            <ArrowRightOutlined className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

        </div>

        {/* Products */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-6">
          {bestSellingProducts.map((product) => (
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