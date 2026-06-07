"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import VirtualTryOn from "@/components/VirtualTryOn";
import { motion } from "framer-motion";

export default function BuilderPage() {
  return (
    <main className="flex-1">
      <Navbar />

      {/* Builder Hero */}
      <section className="pt-28 pb-10 bg-gradient-to-b from-champagne-light to-offwhite">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            <span className="section-label">Virtual Studio</span>
            <h1 className="font-serif text-5xl md:text-6xl text-soft-black mt-3 mb-4">
              Builder
            </h1>
            <p className="font-elegant text-lg text-warm-gray max-w-lg mx-auto">
              Drag, tap, and combine elements to construct your personal aesthetic. Ensure harmony in tone and structure.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Full Virtual Try On */}
      <VirtualTryOn />

      <Footer />
    </main>
  );
}
