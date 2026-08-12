"use client";

import Link from "next/link";
import { ArrowRightOutlined } from "@ant-design/icons";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-neutral-950 text-white">
      {/* Background decoration */}
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-green-500/20 blur-3xl" />

      <div className="absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-green-400/10 blur-3xl" />

      <div className="relative mx-auto grid min-h-[650px] max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-8">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <span className="mb-5 inline-block rounded-full border border-green-400/30 bg-green-400/10 px-4 py-2 text-sm font-semibold tracking-wide text-green-400">
            PREMIUM SPORTS EQUIPMENT
          </span>

          <h1 className="text-5xl font-black leading-[0.95] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
            PLAY HARD.
            <br />
            <span className="text-green-400">PERFORM</span>
            <br />
            HARDER.
          </h1>

          <p className="mt-7 max-w-xl text-base leading-7 text-neutral-400 sm:text-lg">
            Premium sports equipment, footwear and accessories
            built for athletes who never stop pushing their limits.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">

            <Link
              href="/products"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-green-500 px-7 py-4 text-sm font-bold text-black transition-all duration-300 hover:bg-green-400 hover:shadow-lg hover:shadow-green-500/20"
            >
              Shop Equipment

              <ArrowRightOutlined className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              href="/sports"
              className="inline-flex items-center justify-center rounded-full border border-neutral-700 px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:border-green-400 hover:text-green-400"
            >
              Explore Sports
            </Link>

          </div>

          {/* Small Stats */}
          <div className="mt-12 flex flex-wrap gap-8 border-t border-neutral-800 pt-7">

            <div>
              <p className="text-2xl font-black">500+</p>
              <p className="mt-1 text-sm text-neutral-500">
                Products
              </p>
            </div>

            <div>
              <p className="text-2xl font-black">20+</p>
              <p className="mt-1 text-sm text-neutral-500">
                Sports Brands
              </p>
            </div>

            <div>
              <p className="text-2xl font-black">10K+</p>
              <p className="mt-1 text-sm text-neutral-500">
                Athletes Served
              </p>
            </div>

          </div>
        </motion.div>

        {/* RIGHT VISUAL */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative mx-auto w-full max-w-xl"
        >

          <div className="relative aspect-square overflow-hidden rounded-[40px] border border-neutral-800 bg-neutral-900">

            {/* Decorative circle */}
            <div className="absolute left-1/2 top-1/2 h-[75%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-green-400/20" />

            <div className="absolute left-1/2 top-1/2 h-[55%] w-[55%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-400/10 blur-2xl" />

            {/* Temporary product visual */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex h-48 w-48 rotate-[-12deg] items-center justify-center rounded-[35%] bg-gradient-to-br from-green-300 to-green-600 shadow-2xl shadow-green-500/20 sm:h-60 sm:w-60">
                <span className="text-7xl font-black italic text-neutral-950 sm:text-8xl">
                  S
                </span>
              </div>
            </div>

            {/* Floating label */}
            <div className="absolute bottom-7 left-7 rounded-2xl border border-neutral-700 bg-neutral-950/80 px-5 py-4 backdrop-blur-md">
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Built For
              </p>

              <p className="mt-1 text-lg font-bold">
                Every Athlete
              </p>
            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}