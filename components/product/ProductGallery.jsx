"use client";

import { HeartOutlined } from "@ant-design/icons";

export default function ProductGallery({ product }) {
    return (
        <div className="relative">
            {/* Main Image */}
            <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-neutral-100">

                {/* Discount */}
                {product.discount && (
                    <span className="absolute left-5 top-5 z-10 rounded-full bg-green-500 px-4 py-2 text-xs font-black text-neutral-950">
                        -{product.discount}%
                    </span>
                )}

                {/* Wishlist */}
                <button
                    type="button"
                    aria-label={`Add ${product.name} to wishlist`}
                    className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white text-neutral-700 shadow-sm transition-all duration-300 hover:bg-neutral-950 hover:text-white"
                >
                    <HeartOutlined />
                </button>

                {/* Product Visual */}
                <div className="flex h-full items-center justify-center p-10">
                    <div className="flex aspect-square w-3/4 items-center justify-center rounded-[35%] bg-gradient-to-br from-green-200 to-green-500 shadow-2xl transition-transform duration-500 hover:scale-105">
                        <span className="text-6xl font-black italic tracking-tight text-neutral-950 sm:text-8xl">
                            {product.shortName}
                        </span>
                    </div>
                </div>

            </div>
        </div>
    );
}