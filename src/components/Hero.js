"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

const heroSlides = [
  {
    image: "/images/hero_fashion.png",
    title: "The Silk Whisper",
    subtitle: "Fluid movement captured in mulberry silk. A dialogue between structure and softness.",
    edition: "Edition I // Lookbook",
    composition: "100% Organic Fibers",
    feeling: "Weightless, Breathable",
  },
  {
    image: "/images/fashion_editorial_1.png",
    title: "The Linen Grace",
    subtitle: "Sun-kissed textures woven with artisanal care. Where nature meets couture.",
    edition: "Edition II // Summer",
    composition: "Pure Italian Linen",
    feeling: "Airy, Composed",
  },
  {
    image: "/images/fashion_editorial_2.png",
    title: "The Rose Reverie",
    subtitle: "Blush tones that whisper confidence. Tailored precision meets soft femininity.",
    edition: "Edition III // Statement",
    composition: "Silk-Cotton Blend",
    feeling: "Bold, Refined",
  },
];

const tonalColors = [
  { color: "#F8BBD0", name: "Rose" },
  { color: "#E8D5B0", name: "Gold" },
  { color: "#D4C4B0", name: "Sand" },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slide = heroSlides[currentSlide];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-champagne-light via-offwhite to-champagne/30 pt-20">
      {/* Decorative background elements */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-champagne/30 blur-3xl animate-pulse-soft" />
      <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full bg-rose-soft/20 blur-3xl animate-pulse-soft" style={{ animationDelay: "1.5s" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gold-light/10 blur-3xl" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 w-full py-10 lg:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center min-h-[80vh]">
          
          {/* Left — Title & CTA */}
          <motion.div
            key={`left-${currentSlide}`}
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 flex flex-col justify-center order-2 lg:order-1"
          >
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="section-label text-rose-deep mb-6"
            >
              {slide.edition}
            </motion.span>

            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-soft-black mb-6">
              <span className="block">The</span>
              <span className="block italic text-gradient-rose">{slide.title.split(" ").slice(1).join(" ")}</span>
            </h1>

            <p className="font-elegant text-lg lg:text-xl text-warm-gray leading-relaxed max-w-sm mb-10">
              {slide.subtitle}
            </p>

            <div className="flex items-center gap-6">
              <button className="btn-primary group">
                <span className="relative z-10 flex items-center gap-3">
                  <span className="w-8 h-px bg-white/60 group-hover:w-12 transition-all duration-500" />
                  Focus Details
                </span>
              </button>

              <motion.button
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 rounded-full border border-rose-muted/50 flex items-center justify-center hover:bg-champagne/50 transition-all"
                aria-label="Add to wishlist"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-rose-deep">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </motion.button>
            </div>
          </motion.div>

          {/* Center — Hero Image */}
          <motion.div
            key={`center-${currentSlide}`}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center order-1 lg:order-2"
          >
            <div className="relative w-full max-w-md lg:max-w-lg">
              {/* Glow behind image */}
              <div className="absolute inset-4 rounded-3xl bg-gradient-to-br from-champagne-dark/40 to-rose-muted/30 blur-2xl" />
              
              <div className="relative rounded-3xl overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.1)] border border-white/30 aspect-[3/4]">
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  className="img-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, 40vw"
                />

                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
              </div>

              {/* Slide Navigation */}
              <div className="flex items-center justify-center gap-4 mt-6">
                <motion.button
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={prevSlide}
                  className="w-12 h-12 rounded-full border border-warm-gray/30 flex items-center justify-center hover:border-rose-muted hover:bg-champagne/30 transition-all duration-300"
                  aria-label="Previous slide"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                </motion.button>

                <div className="flex gap-2">
                  {heroSlides.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentSlide(i)}
                      className={`transition-all duration-500 rounded-full ${
                        i === currentSlide
                          ? "w-8 h-2 bg-gradient-to-r from-rose-deep to-rose-muted"
                          : "w-2 h-2 bg-warm-gray/30 hover:bg-rose-muted/50"
                      }`}
                      aria-label={`Go to slide ${i + 1}`}
                    />
                  ))}
                </div>

                <motion.button
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={nextSlide}
                  className="w-12 h-12 rounded-full border border-warm-gray/30 flex items-center justify-center hover:border-rose-muted hover:bg-champagne/30 transition-all duration-300"
                  aria-label="Next slide"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Right — Product Specs */}
          <motion.div
            key={`right-${currentSlide}`}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            className="lg:col-span-3 flex flex-col gap-10 order-3"
          >
            {/* Composition */}
            <div>
              <span className="text-[0.65rem] tracking-[0.25em] uppercase text-warm-gray/60 font-medium">
                Composition
              </span>
              <p className="font-elegant text-lg text-soft-black mt-1.5">{slide.composition}</p>
            </div>

            {/* Tonal Range */}
            <div>
              <span className="text-[0.65rem] tracking-[0.25em] uppercase text-warm-gray/60 font-medium">
                Tonal Range
              </span>
              <div className="flex gap-2.5 mt-3">
                {tonalColors.map((tc) => (
                  <motion.div
                    key={tc.name}
                    whileHover={{ scale: 1.2, y: -3 }}
                    className="w-8 h-8 rounded-full shadow-md cursor-pointer border-2 border-white"
                    style={{ backgroundColor: tc.color }}
                    title={tc.name}
                  />
                ))}
              </div>
            </div>

            {/* Feeling */}
            <div>
              <span className="text-[0.65rem] tracking-[0.25em] uppercase text-warm-gray/60 font-medium">
                Feeling
              </span>
              <p className="font-serif italic text-lg text-soft-black mt-1.5">{slide.feeling}</p>
            </div>

            {/* Explore CTA */}
            <motion.div
              className="mt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <a href="#experience" className="group flex items-center gap-3 text-[0.75rem] tracking-[0.15em] uppercase text-warm-gray hover:text-rose-deep transition-colors duration-300">
                Explore Looks
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
