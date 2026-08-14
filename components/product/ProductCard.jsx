"use client";

import Link from "next/link";
import { useWishlist } from "@/context/WishlistContext";
import toast from "react-hot-toast";
import {
  HeartOutlined,
  ShoppingCartOutlined,
  StarFilled,
} from "@ant-design/icons";

export default function ProductCard({ product }) {
  const {
    toggleWishlist,
    isInWishlist,
  } = useWishlist();

  const wishlistActive = isInWishlist(product.slug);
  return (
    <article className="group relative">

      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden rounded-3xl bg-neutral-100">

        {/* Discount Badge */}
        {product.discount && (
          <span className="absolute left-4 top-4 z-10 rounded-full bg-green-500 px-3 py-1.5 text-xs font-bold text-black">
            -{product.discount}%
          </span>
        )}

        {/* Wishlist */}
        <button
          type="button"
          aria-label={
            wishlistActive
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          onClick={() => {
            toggleWishlist(product);

            toast.success(
              wishlistActive
                ? "Removed from wishlist"
                : "Added to wishlist",
              {
                duration: 1800,
              }
            );
          }}
          className={`absolute right-4 top-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full shadow-sm transition-all duration-300 ${wishlistActive
              ? "bg-green-500 text-neutral-950"
              : "bg-white text-neutral-700 hover:bg-neutral-950 hover:text-white"
            }`}
        >
          <HeartOutlined />
        </button>

        {/* Image */}
        <Link
          href={`/products/${product.slug}`}
          className="flex h-full w-full items-center justify-center"
        >
          <div className="flex h-3/5 w-3/5 items-center justify-center rounded-[35%] bg-gradient-to-br from-green-200 to-green-500 transition-transform duration-500 group-hover:scale-110">
            <span className="text-5xl font-black italic text-neutral-950">
              {product.shortName}
            </span>
          </div>
        </Link>

        {/* Quick Add */}
        <button
          type="button"
          className="absolute bottom-4 left-4 right-4 flex translate-y-2 items-center justify-center gap-2 rounded-full bg-neutral-950 px-5 py-3 text-sm font-bold text-white opacity-0 transition-all duration-300 hover:bg-green-500 hover:text-black group-hover:translate-y-0 group-hover:opacity-100"
        >
          <ShoppingCartOutlined />
          Add to Cart
        </button>

      </div>

      {/* Product Info */}
      <div className="pt-5">

        <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
          {product.category}
        </p>

        <Link href={`/products/${product.slug}`}>
          <h3 className="mt-1 line-clamp-2 text-base font-bold text-neutral-950 transition-colors hover:text-green-600 sm:text-lg">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="mt-2 flex items-center gap-2">

          <div className="flex items-center gap-0.5 text-yellow-500">
            {[...Array(5)].map((_, index) => (
              <StarFilled
                key={index}
                className="text-xs"
              />
            ))}
          </div>

          <span className="text-xs text-neutral-400">
            ({product.reviews})
          </span>

        </div>

        {/* Price */}
        <div className="mt-3 flex items-center gap-3">

          <span className="text-lg font-black text-neutral-950">
            ${product.price}
          </span>

          {product.oldPrice && (
            <span className="text-sm text-neutral-400 line-through">
              ${product.oldPrice}
            </span>
          )}

        </div>

      </div>

    </article>
  );
}