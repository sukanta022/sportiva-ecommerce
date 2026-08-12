"use client";

import { motion } from "framer-motion";
import {
  TruckOutlined,
  SafetyCertificateOutlined,
  SyncOutlined,
  CustomerServiceOutlined,
} from "@ant-design/icons";

const benefits = [
  {
    title: "Fast Delivery",
    description:
      "Get your sports essentials delivered quickly and safely.",
    icon: TruckOutlined,
  },
  {
    title: "Quality Gear",
    description:
      "Shop carefully selected equipment built for performance.",
    icon: SafetyCertificateOutlined,
  },
  {
    title: "Easy Returns",
    description:
      "Enjoy a simple and hassle-free return experience.",
    icon: SyncOutlined,
  },
  {
    title: "Expert Support",
    description:
      "Our support team is ready to help whenever you need us.",
    icon: CustomerServiceOutlined,
  },
];

export default function WhySportiva() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">

          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-green-600">
            The Sportiva Difference
          </p>

          <h2 className="text-3xl font-black tracking-tight text-neutral-950 sm:text-4xl lg:text-5xl">
            Built Around
            <span className="text-green-500"> Your Game.</span>
          </h2>

          <p className="mt-4 text-sm leading-6 text-neutral-500 sm:text-base">
            From choosing the right gear to getting it delivered,
            we make your sports shopping experience simple.
          </p>

        </div>

        {/* Benefits */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {benefits.map((benefit, index) => {

            const Icon = benefit.icon;

            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="group rounded-3xl border border-neutral-200 bg-neutral-50 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-green-500 hover:bg-neutral-950"
              >

                {/* Icon */}
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-xl text-neutral-900 shadow-sm transition-all duration-300 group-hover:bg-green-500 group-hover:text-black">
                  <Icon />
                </div>

                {/* Content */}
                <h3 className="mt-6 text-lg font-extrabold text-neutral-950 transition-colors duration-300 group-hover:text-white">
                  {benefit.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-neutral-500 transition-colors duration-300 group-hover:text-neutral-400">
                  {benefit.description}
                </p>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}