"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";

const defaultItems = [
  {
    id: 1,
    title: "Silk Cascade Blouse",
    description: "A flowing silhouette that drapes like water — pure mulberry silk, hand-finished seams.",
    price: "$420",
    image: "/images/fashion_editorial_1.png",
    tag: "New Arrival",
  },
  {
    id: 2,
    title: "The Atelier Trousers",
    description: "Wide-leg tailoring in brushed linen. Relaxed luxury for the modern muse.",
    price: "$380",
    image: "/images/fashion_editorial_2.png",
    tag: "Editor's Pick",
  },
  {
    id: 3,
    title: "Champagne Wrap Dress",
    description: "Effortless elegance — a wrap dress in champagne satin with tonal stitching.",
    price: "$560",
    image: "/images/fashion_editorial_3.png",
    tag: "Bestseller",
  },
  {
    id: 4,
    title: "Pearl Collar Top",
    description: "Minimalist luxury with pearl-button detail. Organic cotton, Italian-cut.",
    price: "$290",
    image: "/images/product_accessories.png",
    tag: "Limited",
  },
];

export default function SectionSlider({
  sectionId = "experience",
  label = "Curated Selection",
  title = "The Experience",
  subtitle = "Each piece is a whisper of intention — designed to move with you, crafted to endure beyond seasons.",
  items = defaultItems,
  reversed = false,
  bgClass = "bg-section-white",
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [activeItem, setActiveItem] = useState(0);
  const scrollRef = useRef(null);

  const scrollTo = (direction) => {
    if (!scrollRef.current) return;
    const scrollAmount = 380;
    scrollRef.current.scrollBy({
      left: direction === "next" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section id={sectionId} className={`py-24 lg:py-32 overflow-hidden ${bgClass}`} ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className={`grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16 items-end ${reversed ? "lg:text-right" : ""}`}
        >
          <div className={reversed ? "lg:order-2" : ""}>
            <span className="section-label">{label}</span>
            <h2 className="section-title text-4xl md:text-5xl lg:text-6xl mt-3">{title}</h2>
          </div>
          <div className={reversed ? "lg:order-1" : ""}>
            <p className="font-elegant text-lg text-warm-gray leading-relaxed max-w-lg">
              {subtitle}
            </p>
          </div>
        </motion.div>

        {/* Content Grid */}
        <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 ${reversed ? "direction-rtl" : ""}`}>
          {/* Featured Image */}
          <motion.div
            initial={{ opacity: 0, x: reversed ? 60 : -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className={`lg:col-span-5 ${reversed ? "lg:order-2" : "lg:order-1"}`}
            style={{ direction: "ltr" }}
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] group cursor-pointer">
              <div className="absolute inset-3 rounded-2xl bg-gradient-to-br from-champagne/40 to-rose-muted/20 blur-2xl -z-10" />
              <Image
                src={items[activeItem]?.image || items[0].image}
                alt={items[activeItem]?.title || items[0].title}
                fill
                className="img-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

              {/* Tag badge */}
              <div className="absolute top-6 left-6">
                <span className="glass-card px-4 py-1.5 rounded-full text-[0.7rem] tracking-[0.1em] uppercase font-medium text-soft-black">
                  {items[activeItem]?.tag || items[0].tag}
                </span>
              </div>

              {/* Price overlay */}
              <div className="absolute bottom-6 right-6">
                <span className="glass-card px-5 py-2 rounded-full font-serif text-xl text-soft-black">
                  {items[activeItem]?.price || items[0].price}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Item Cards Slider */}
          <motion.div
            initial={{ opacity: 0, x: reversed ? -60 : 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
            className={`lg:col-span-7 flex flex-col justify-between ${reversed ? "lg:order-1" : "lg:order-2"}`}
            style={{ direction: "ltr" }}
          >
            {/* Horizontal scroll cards */}
            <div
              ref={scrollRef}
              className="flex gap-5 overflow-x-auto hide-scrollbar pb-4 snap-x snap-mandatory"
            >
              {items.map((item, index) => (
                <motion.div
                  key={item.id}
                  whileHover={{ y: -6 }}
                  onClick={() => setActiveItem(index)}
                  className={`flex-shrink-0 w-72 rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 snap-start ${
                    activeItem === index
                      ? "ring-2 ring-rose-muted shadow-lg shadow-rose-muted/10"
                      : "ring-1 ring-warm-gray/10 hover:ring-rose-muted/40"
                  }`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="img-cover"
                      sizes="280px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/15 to-transparent" />
                  </div>
                  <div className="p-5 bg-white">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-serif text-base text-soft-black">{item.title}</h3>
                      <span className="text-rose-deep font-medium text-sm">{item.price}</span>
                    </div>
                    <p className="text-warm-gray text-xs leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Navigation Controls */}
            <div className="flex items-center justify-between mt-8">
              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => scrollTo("prev")}
                  className="w-11 h-11 rounded-full border border-warm-gray/20 flex items-center justify-center hover:border-rose-muted hover:bg-champagne/30 transition-all duration-300"
                  aria-label="Previous"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => scrollTo("next")}
                  className="w-11 h-11 rounded-full border border-warm-gray/20 flex items-center justify-center hover:border-rose-muted hover:bg-champagne/30 transition-all duration-300"
                  aria-label="Next"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </motion.button>
              </div>

              <button className="btn-outline text-xs">
                <span>View Collection</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
