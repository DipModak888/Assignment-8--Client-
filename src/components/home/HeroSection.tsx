"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, HeartHandshake, Leaf, Sparkles } from "lucide-react";

const highlights = [
  {
    id: 1,
    title: "Winter Clothes Drive",
    subtitle: "Warmth shared with families in Mirpur",
    category: "Donation",
    image:
      "https://as2.ftcdn.net/v2/jpg/17/08/57/07/1000_F_1708570762_XUWNhC3E5BvB1CVK3A4EQc6RErKGeKL6.jpg",
    icon: HeartHandshake,
  },
  {
    id: 2,
    title: "Lakeside Tree Plantation",
    subtitle: "Building a greener Dhaka together",
    category: "Plantation",
    image:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=900&q=80",
    icon: Leaf,
  },
  {
    id: 3,
    title: "Neighbourhood Cleanup",
    subtitle: "Volunteers turning streets spotless",
    category: "Cleanup",
    image:
      "https://cleanupthecommunity.com/wp-content/uploads/2024/12/Clean-Up-The-Community-4-copy.webp",
    icon: Sparkles,
  },
];

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = highlights[activeIndex];
  const ActiveIcon = current.icon;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? highlights.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === highlights.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="container-page grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
        <div>
          <h1 className="text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">
            Your neighbourhood is already asking for a hand.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Sohay connects people who want to help with the drives, cleanups and plantations happening around them. Host one, join one, and keep track of every hour you gave.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/upcoming-events" className="btn btn-primary">
              Browse upcoming events
            </Link>
            <Link href="/dashboard/create-event" className="btn btn-outline">
              Host an event
            </Link>
          </div>
        </div>

        {/* Interactive Photo Showcase */}
        <div className="relative mx-auto w-full max-w-md">
          {/* Main Photo Card */}
          <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
            <img
              key={current.id}
              src={current.image}
              alt={current.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

            {/* Top Left Category Badge */}
            <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-primary/90 px-3 py-1 text-xs font-semibold text-primary-foreground backdrop-blur-sm">
              <ActiveIcon className="size-3.5" />
              {current.category}
            </div>

            {/* Bottom Caption & Controls */}
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white">
              <div>
                <p className="font-display text-lg font-bold leading-snug">
                  {current.title}
                </p>
                <p className="mt-0.5 text-xs text-white/80">
                  {current.subtitle}
                </p>
              </div>
              <div className="flex shrink-0 gap-1.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous photo"
                  className="flex size-8 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm transition hover:bg-white/35"
                >
                  <ChevronLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next photo"
                  className="flex size-8 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm transition hover:bg-white/35"
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Thumbnail Strip */}
          <div className="mt-3 grid grid-cols-3 gap-3">
            {highlights.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`relative aspect-[16/10] overflow-hidden rounded-xl border-2 transition-all ${isActive
                    ? "border-primary shadow-md ring-2 ring-primary/20"
                    : "border-transparent opacity-65 hover:opacity-100"
                    }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}