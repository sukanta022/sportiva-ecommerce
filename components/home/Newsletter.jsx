"use client";

import { ArrowRightOutlined, MailOutlined } from "@ant-design/icons";
import { motion } from "framer-motion";

export default function Newsletter() {
  return (
    <section className="bg-neutral-50 px-6 py-20 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[32px] bg-green-500 px-6 py-16 text-center sm:px-12 lg:px-20"
        >

          {/* Decorative Elements */}
          <div className="absolute -left-20 -top-20 h-56 w-56 rounded-full border-[40px] border-black/5" />

          <div className="absolute -bottom-24 -right-20 h-64 w-64 rounded-full border-[45px] border-black/5" />

          <div className="relative mx-auto max-w-3xl">

            {/* Icon */}
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-neutral-950 text-xl text-green-400">
              <MailOutlined />
            </div>

            {/* Heading */}
            <p className="mt-6 text-xs font-black uppercase tracking-[0.2em] text-neutral-950/60">
              Stay In The Game
            </p>

            <h2 className="mt-3 text-3xl font-black tracking-tight text-neutral-950 sm:text-4xl lg:text-5xl">
              Get The Latest Gear.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-neutral-950/70 sm:text-base">
              Subscribe for exclusive deals, new arrivals,
              product drops and sports inspiration.
            </p>

            {/* Form */}
            <form
              onSubmit={(event) => event.preventDefault()}
              className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
            >

              <div className="flex flex-1 items-center gap-3 rounded-full bg-white px-5 py-3.5">

                <MailOutlined className="text-neutral-400" />

                <input
                  type="email"
                  placeholder="Enter your email address"
                  aria-label="Email address"
                  className="w-full bg-transparent text-sm text-neutral-950 outline-none placeholder:text-neutral-400"
                  required
                />

              </div>

              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-neutral-950 px-7 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:bg-neutral-800"
              >
                Subscribe

                <ArrowRightOutlined className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>

            </form>

            <p className="mt-4 text-xs font-medium text-neutral-950/50">
              No spam. Unsubscribe anytime.
            </p>

          </div>

        </motion.div>

      </div>
    </section>
  );
}