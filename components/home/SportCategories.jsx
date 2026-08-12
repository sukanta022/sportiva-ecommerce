"use client";

import Link from "next/link";
import { ArrowRightOutlined  } from "@ant-design/icons";

const sports = [
  {
    name: "Football",
    slug: "football",
    description: "Boots, balls & training gear",
    icon: "⚽",
  },
  {
    name: "Cricket",
    slug: "cricket",
    description: "Bats, balls & protective gear",
    icon: "🏏",
  },
  {
    name: "Basketball",
    slug: "basketball",
    description: "Balls, shoes & accessories",
    icon: "🏀",
  },
  {
    name: "Tennis",
    slug: "tennis",
    description: "Rackets, balls & equipment",
    icon: "🎾",
  },
  {
    name: "Badminton",
    slug: "badminton",
    description: "Rackets, shuttlecocks & gear",
    icon: "🏸",
  },
  {
    name: "Running",
    slug: "running",
    description: "Shoes, clothing & accessories",
    icon: "🏃",
  },
  {
    name: "Gym & Fitness",
    slug: "fitness",
    description: "Training & workout equipment",
    icon: "🏋️",
  },
  {
    name: "Outdoor",
    slug: "outdoor",
    description: "Adventure & outdoor gear",
    icon: "🥾",
  },
];

export default function SportCategories() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-green-600">
              Find Your Sport
            </p>

            <h2 className="text-3xl font-black tracking-tight text-neutral-950 sm:text-4xl lg:text-5xl">
              Shop By Sport
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-neutral-500 sm:text-base">
              Explore premium equipment and gear designed
              for the way you play.
            </p>
          </div>

          <Link
            href="/sports"
            className="group inline-flex items-center gap-2 text-sm font-bold text-neutral-900 transition-colors hover:text-green-600"
          >
            View All Sports

            <ArrowRightOutlined  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>

        </div>

        {/* Sports Grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">

          {sports.map((sport) => (
            <Link
              key={sport.slug}
              href={`/category/${sport.slug}`}
              className="group relative min-h-[220px] overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-green-500 hover:bg-neutral-950 hover:shadow-xl hover:shadow-neutral-200/50"
            >

              {/* Background Decoration */}
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-green-500/5 transition-all duration-500 group-hover:scale-150 group-hover:bg-green-500/10" />

              {/* Icon */}
              <div className="relative flex h-full flex-col justify-between">

                <div className="flex items-start justify-between">

                  <span className="text-4xl transition-transform duration-300 group-hover:scale-110">
                    {sport.icon}
                  </span>

                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-500 transition-all duration-300 group-hover:border-green-500 group-hover:bg-green-500 group-hover:text-black">
                    <ArrowRightOutlined />
                  </span>

                </div>

                <div className="mt-12">

                  <h3 className="text-lg font-extrabold text-neutral-950 transition-colors duration-300 group-hover:text-white sm:text-xl">
                    {sport.name}
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-neutral-500 transition-colors duration-300 group-hover:text-neutral-400 sm:text-sm">
                    {sport.description}
                  </p>

                </div>

              </div>

            </Link>
          ))}

        </div>

      </div>
    </section>
  );
}