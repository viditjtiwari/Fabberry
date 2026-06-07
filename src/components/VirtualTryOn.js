"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";

const clothingItems = [
  { id: 1, name: "Silk Cascade Blouse", price: "$420", image: "/images/fashion_editorial_1.png", category: "Tops" },
  { id: 2, name: "Champagne Wrap Dress", price: "$560", image: "/images/fashion_editorial_2.png", category: "Dresses" },
  { id: 3, name: "The Atelier Trousers", price: "$380", image: "/images/fashion_editorial_3.png", category: "Bottoms" },
  { id: 4, name: "Pearl Collar Top", price: "$290", image: "/images/product_accessories.png", category: "Tops" },
  { id: 5, name: "Rose Satin Heels", price: "$340", image: "/images/category_shoes.png", category: "Shoes" },
];

export default function VirtualTryOn() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [selectedItems, setSelectedItems] = useState([]);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const toggleItem = (item) => {
    setSelectedItems((prev) =>
      prev.find((i) => i.id === item.id)
        ? prev.filter((i) => i.id !== item.id)
        : [...prev, item]
    );
  };

  const totalPrice = selectedItems.reduce((sum, item) => {
    return sum + parseInt(item.price.replace("$", ""));
  }, 0);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer?.files?.[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (ev) => setUploadedImage(ev.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (ev) => setUploadedImage(ev.target.result);
      reader.readAsDataURL(file);
    }
  };

  return (
    <section id="try-it-out" className="py-24 lg:py-32 bg-section-pink relative overflow-hidden" ref={ref}>
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-rose-muted/30 to-transparent" />
      <div className="absolute -top-20 right-20 w-80 h-80 rounded-full bg-gold-light/15 blur-3xl" />
      <div className="absolute -bottom-20 left-20 w-60 h-60 rounded-full bg-rose-muted/10 blur-3xl" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <span className="section-label">Interactive</span>
          <h2 className="section-title text-4xl md:text-5xl mt-3">Try It Out</h2>
          <p className="font-elegant text-lg text-warm-gray mt-4 max-w-lg mx-auto">
            Your virtual fitting room — drag, tap, and combine elements to construct your personal aesthetic.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left — Upload / Model Area */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="lg:col-span-6"
          >
            <div className="glass-card rounded-3xl p-6 lg:p-8 h-full">
              {/* Upload Area */}
              <div
                onDrop={handleDrop}
                onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
                onDragLeave={() => setIsDragOver(false)}
                className={`relative rounded-2xl overflow-hidden aspect-[3/4] flex items-center justify-center transition-all duration-500 ${
                  isDragOver
                    ? "bg-champagne border-2 border-dashed border-rose-deep scale-[1.02]"
                    : uploadedImage
                    ? "bg-cream"
                    : "bg-gradient-to-b from-cream to-champagne-light border-2 border-dashed border-rose-muted/30"
                }`}
              >
                {uploadedImage ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={uploadedImage} alt="Your photo" className="img-cover rounded-xl" />
                    <button
                      onClick={() => setUploadedImage(null)}
                      className="absolute top-4 right-4 glass-card w-9 h-9 rounded-full flex items-center justify-center hover:bg-white/80 transition-colors"
                      aria-label="Remove photo"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 6L6 18M6 6l12 12" />
                      </svg>
                    </button>
                  </>
                ) : (
                  <div className="relative w-full h-full flex flex-col items-center justify-center">
                    {/* Model silhouette placeholder */}
                    <Image
                      src="/images/try_on_model.png"
                      alt="Model silhouette"
                      fill
                      className="object-contain opacity-30 p-10"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="relative z-10 text-center px-6">
                      <div className="w-16 h-16 rounded-full bg-champagne/80 flex items-center justify-center mx-auto mb-4">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-rose-deep">
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                          <polyline points="17 8 12 3 7 8" />
                          <line x1="12" y1="3" x2="12" y2="15" />
                        </svg>
                      </div>
                      <p className="font-elegant text-lg text-soft-black mb-1">Drop your photo here</p>
                      <p className="text-warm-gray/60 text-xs mb-4">or click to browse</p>
                      <label className="btn-outline text-xs cursor-pointer inline-block">
                        <span>Upload Photo</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileSelect}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                )}

                {/* Selected items overlay chips */}
                {selectedItems.length > 0 && (
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
                    {selectedItems.map((item) => (
                      <motion.span
                        key={item.id}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        className="glass-rose px-3 py-1.5 rounded-full text-[0.65rem] tracking-wider uppercase font-medium text-soft-black flex items-center gap-2"
                      >
                        {item.name.split(" ")[0]}
                        <button onClick={() => toggleItem(item)} className="hover:text-rose-deep" aria-label="Remove item">
                          ×
                        </button>
                      </motion.span>
                    ))}
                  </div>
                )}
              </div>

              {/* Bottom Bar */}
              <div className="flex items-center justify-between mt-6">
                <div className="flex items-center gap-3">
                  <span className="text-[0.7rem] tracking-[0.15em] uppercase text-warm-gray font-medium">Total</span>
                  <span className="font-serif text-2xl text-soft-black">${totalPrice}</span>
                </div>
                <button className="btn-primary text-xs group" disabled={selectedItems.length === 0}>
                  <span className="relative z-10 flex items-center gap-2">
                    Add to Bag
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                      <line x1="3" y1="6" x2="21" y2="6" />
                      <path d="M16 10a4 4 0 0 1-8 0" />
                    </svg>
                  </span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right — Clothing Selection */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
            className="lg:col-span-6 flex flex-col"
          >
            {/* Auto-style button */}
            <button className="w-full py-4 rounded-2xl bg-gradient-to-r from-rose-muted via-champagne-dark to-rose-muted text-white text-[0.8rem] tracking-[0.15em] uppercase font-medium hover:shadow-lg hover:shadow-rose-muted/20 transition-all duration-500 mb-8 animate-gradient">
              ✨ Auto-Style Me
            </button>

            {/* Category tabs */}
            <div className="mb-6">
              <span className="text-[0.7rem] tracking-[0.2em] uppercase text-warm-gray/70 font-medium">
                Tops & Outerwear
              </span>
            </div>

            {/* Clothing Grid */}
            <div className="grid grid-cols-3 gap-4">
              {clothingItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.08, duration: 0.5 }}
                  onClick={() => toggleItem(item)}
                  className={`relative rounded-xl overflow-hidden cursor-pointer group transition-all duration-400 ${
                    selectedItems.find((i) => i.id === item.id)
                      ? "ring-2 ring-rose-deep shadow-lg shadow-rose-deep/15 scale-[0.97]"
                      : "ring-1 ring-warm-gray/10 hover:ring-rose-muted/50"
                  }`}
                >
                  <div className="aspect-square relative overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="img-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 768px) 33vw, 18vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />

                    {/* Selection indicator */}
                    {selectedItems.find((i) => i.id === item.id) && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute top-2 right-2 w-6 h-6 bg-rose-deep rounded-full flex items-center justify-center"
                      >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </motion.div>
                    )}
                  </div>

                  <div className="p-3 bg-white">
                    <p className="text-[0.7rem] text-soft-black font-medium truncate">{item.name}</p>
                    <p className="text-[0.65rem] text-rose-deep">{item.price}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Style Tip */}
            <div className="mt-8 glass-rose rounded-2xl p-5">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-rose-deep/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-rose-deep">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="16" x2="12" y2="12" />
                    <line x1="12" y1="8" x2="12.01" y2="8" />
                  </svg>
                </div>
                <div>
                  <p className="text-[0.75rem] font-medium text-soft-black mb-1">Style Tip</p>
                  <p className="text-[0.7rem] text-warm-gray leading-relaxed">
                    Pair the Silk Cascade Blouse with The Atelier Trousers for an effortlessly chic monochrome look.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
