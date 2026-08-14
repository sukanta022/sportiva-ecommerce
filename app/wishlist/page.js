"use client";

import Link from "next/link";
import { HeartFilled, ArrowRightOutlined } from "@ant-design/icons";

import { useWishlist } from "@/context/WishlistContext";

export default function WishlistPage() {
  const {
    wishlistItems,
    removeFromWishlist,
  } = useWishlist();

  return (
    <main className="min-h-screen bg-white">

      {/* Header */}
      <section className="border-b border-neutral-200 bg-neutral-50">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-600">
            Saved Products
          </p>

          <h1 className="mt-2 text-4xl font-black tracking-tight text-neutral-950">
            My Wishlist
          </h1>

          <p className="mt-3 text-sm text-neutral-500">
            {wishlistItems.length}{" "}
            {wishlistItems.length === 1
              ? "product"
              : "products"}{" "}
            saved
          </p>

        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">

        {wishlistItems.length === 0 ? (
          <div className="flex min-h-[420px] flex-col items-center justify-center rounded-3xl border border-dashed border-neutral-300 bg-neutral-50 px-6 text-center">

            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-sm">
              <HeartFilled className="text-2xl text-neutral-300" />
            </div>

            <h2 className="mt-5 text-2xl font-black text-neutral-950">
              Your wishlist is empty
            </h2>

            <p className="mt-2 max-w-md text-sm leading-6 text-neutral-500">
              Save products you love and easily find them
              here whenever you're ready to shop.
            </p>

            <Link
              href="/products"
              className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-neutral-950 px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-green-500 hover:text-neutral-950 hover:shadow-lg"
            >
              Browse Products
              <ArrowRightOutlined />
            </Link>

          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {wishlistItems.map((product) => (
              <article
                key={product.slug}
                className="group overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >

                {/* Image */}
                <Link
                  href={`/products/${product.slug}`}
                  className="flex aspect-square cursor-pointer items-center justify-center bg-neutral-100"
                >
                  <div className="flex h-3/5 w-3/5 items-center justify-center rounded-[35%] bg-gradient-to-br from-green-200 to-green-500 transition-transform duration-500 group-hover:scale-110">
                    <span className="text-5xl font-black italic text-neutral-950">
                      {product.shortName}
                    </span>
                  </div>
                </Link>

                {/* Info */}
                <div className="p-5">

                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    {product.category}
                  </p>

                  <Link
                    href={`/products/${product.slug}`}
                    className="cursor-pointer"
                  >
                    <h2 className="mt-1 line-clamp-2 text-base font-bold text-neutral-950 transition-colors hover:text-green-600">
                      {product.name}
                    </h2>
                  </Link>

                  <div className="mt-4 flex items-center justify-between">

                    <span className="text-lg font-black text-neutral-950">
                      ${product.price}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        removeFromWishlist(product.slug)
                      }
                      className="cursor-pointer rounded-full px-3 py-2 text-xs font-bold text-red-500 transition-colors hover:bg-red-50"
                    >
                      Remove
                    </button>

                  </div>

                </div>

              </article>
            ))}

          </div>
        )}

      </section>

    </main>
  );
}