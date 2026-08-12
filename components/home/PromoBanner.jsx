"use client";

import Link from "next/link";
import { ArrowRightOutlined } from "@ant-design/icons";
import { motion } from "framer-motion";

export default function PromoBanner() {
  return (
    <section className="bg-neutral-50 px-6 py-20 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="relative min-h-[480px] overflow-hidden rounded-[32px] bg-neutral-950"
        >

          {/* Background Glow */}
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-green-500/20 blur-3xl" />

          <div className="absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-green-500/10 blur-3xl" />

          {/* Decorative Circle */}
          <div className="absolute right-[-10%] top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full border border-green-400/10" />

          <div className="relative grid min-h-[480px] items-center gap-10 px-8 py-16 sm:px-12 lg:grid-cols-2 lg:px-16">

            {/* LEFT CONTENT */}
            <div className="max-w-xl">

              <span className="inline-flex rounded-full border border-green-400/30 bg-green-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-green-400">
                Limited Time Offer
              </span>

              <h2 className="mt-6 text-4xl font-black leading-[0.95] tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">
                GEAR UP
                <br />
                FOR THE
                <br />
                <span className="text-green-400">GAME.</span>
              </h2>

              <p className="mt-6 max-w-md text-sm leading-6 text-neutral-400 sm:text-base">
                Upgrade your game with premium sports equipment.
                Get up to 30% off selected products for a limited time.
              </p>

              <Link
                href="/products?sale=true"
                className="group mt-8 inline-flex items-center gap-3 rounded-full bg-green-500 px-7 py-4 text-sm font-bold text-black transition-all duration-300 hover:bg-green-400 hover:shadow-lg hover:shadow-green-500/20"
              >
                Shop The Sale

                <ArrowRightOutlined className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

            </div>

            {/* RIGHT VISUAL */}
            <div className="relative flex min-h-[300px] items-center justify-center lg:min-h-[400px]">

              {/* Outer Circle */}
              <div className="absolute h-[280px] w-[280px] rounded-full border border-green-400/20 sm:h-[350px] sm:w-[350px]" />

              {/* Inner Glow */}
              <div className="absolute h-[200px] w-[200px] rounded-full bg-green-400/10 blur-2xl sm:h-[260px] sm:w-[260px]" />

              {/* Product Visual */}
              <motion.div
                animate={{
                  y: [0, -12, 0],
                  rotate: [-5, 0, -5],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative z-10 flex h-48 w-48 rotate-[-8deg] items-center justify-center rounded-[35%] bg-gradient-to-br from-green-200 via-green-400 to-green-600 shadow-2xl shadow-green-500/20 sm:h-64 sm:w-64"
              >
                <span className="text-8xl font-black italic text-neutral-950 sm:text-9xl">
                  S
                </span>
              </motion.div>

              {/* Floating Badge */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute bottom-5 right-0 z-20 rounded-2xl border border-neutral-700 bg-neutral-900/90 px-5 py-4 shadow-xl backdrop-blur-md sm:right-4"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  Save Up To
                </p>

                <p className="mt-1 text-2xl font-black text-green-400">
                  30% OFF
                </p>
              </motion.div>

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}