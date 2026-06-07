"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

export default function ProductGrid({
  sectionId = "shop",
  label = "Curated",
  title = "Shop by Category",
  bgClass = "bg-section-white",
  products = [],
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  const defaultProducts = [
    {
      id: 1,
      name: "Silk Cascade Blouse",
      category: "Tops",
      price: "$420",
      image: "/images/fashion_editorial_1.png",
      badge: "New",
    },
    {
      id: 2,
      name: "The Atelier Trousers",
      category: "Bottoms",
      price: "$380",
      image: "/images/fashion_editorial_2.png",
      badge: null,
    },
    {
      id: 3,
      name: "Champagne Envelope Clutch",
      category: "Accessories",
      price: "$260",
      image: "/images/category_bags.png",
      badge: "Trending",
    },
    {
      id: 4,
      name: "Pearl Drop Earrings",
      category: "Jewelry",
      price: "$180",
      image: "/images/category_jewelry.png",
      badge: null,
    },
    {
      id: 5,
      name: "Rose Satin Heels",
      category: "Shoes",
      price: "$340",
      image: "/images/category_shoes.png",
      badge: "Limited",
    },
  ];

  const items = products.length > 0 ? products : defaultProducts;

  return (
    <section id={sectionId} className={`py-24 lg:py-32 ${bgClass}`} ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <span className="section-label">{label}</span>
          <h2 className="section-title text-4xl md:text-5xl mt-3 mb-4">{title}</h2>
          <div className="line-accent-long mx-auto mt-4" />
        </motion.div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 lg:gap-6">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
                delay: index * 0.1,
              }}
              className="product-card group rounded-2xl overflow-hidden bg-white cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative aspect-[3/4] overflow-hidden bg-cream">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="card-image img-cover"
                  sizes="(max-width: 768px) 50vw, 20vw"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-soft-black/0 group-hover:bg-soft-black/10 transition-colors duration-500" />

                {/* Badge */}
                {item.badge && (
                  <div className="absolute top-3 left-3">
                    <span className="bg-rose-deep text-white text-[0.6rem] tracking-[0.12em] uppercase font-medium px-3 py-1 rounded-full">
                      {item.badge}
                    </span>
                  </div>
                )}

                {/* Quick Actions */}
                <div className="absolute bottom-3 left-3 right-3 flex gap-2 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                  <button className="flex-1 glass-card py-2.5 rounded-xl text-[0.7rem] font-medium tracking-wider uppercase text-soft-black hover:bg-white/80 transition-colors">
                    Quick View
                  </button>
                  <button className="glass-card w-10 h-10 rounded-xl flex items-center justify-center hover:bg-white/80 transition-colors" aria-label="Add to wishlist">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Info */}
              <div className="p-4">
                <span className="text-[0.65rem] tracking-[0.15em] uppercase text-warm-gray/60">
                  {item.category}
                </span>
                <h3 className="font-serif text-sm text-soft-black mt-1 leading-snug">
                  {item.name}
                </h3>
                <p className="text-rose-deep font-medium text-sm mt-2">{item.price}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="text-center mt-14"
        >
          <button className="btn-outline">
            <span>View All</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
