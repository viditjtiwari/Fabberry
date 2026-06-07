"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const features = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
        <path d="M9 9h.01M15 9h.01" />
        <path d="M2 12h2M20 12h2M12 2v2M12 20v2" />
        <path d="M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
    ),
    title: "Sustainability",
    description: "Every fiber is sourced responsibly. We partner with certified organic farms and use zero-waste production methods to honor the planet.",
    stat: "92%",
    statLabel: "Organic Materials",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    title: "Quality",
    description: "Hand-finished seams, Italian-sourced fabrics, and triple-quality inspection. Each piece is built to transcend seasons and trends.",
    stat: "100%",
    statLabel: "Hand Inspected",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        <path d="M12 5.67L9.5 8.17" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
    title: "Personalization",
    description: "Your style, your rules. From monogramming to custom fits, we tailor every detail to reflect who you are — uniquely, beautifully.",
    stat: "∞",
    statLabel: "Bespoke Options",
  },
];

export default function WhyChooseUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="py-24 lg:py-32 bg-section-cream relative overflow-hidden" ref={ref}>
      {/* Decorative line */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-rose-muted/20 to-transparent" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-20"
        >
          <span className="section-label">Our Promise</span>
          <h2 className="section-title text-4xl md:text-5xl mt-3">Why Choose Us</h2>
          <p className="font-elegant text-lg text-warm-gray mt-4 max-w-md mx-auto">
            Three pillars that define the Fabberry experience — crafted for the conscious connoisseur.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
                delay: index * 0.15,
              }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="glass-card rounded-3xl p-8 lg:p-10 text-center group cursor-default hover:shadow-xl hover:shadow-rose-muted/10 transition-shadow duration-500"
            >
              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-champagne to-champagne-dark/40 flex items-center justify-center mx-auto mb-6 text-rose-deep group-hover:scale-110 transition-transform duration-500">
                {feature.icon}
              </div>

              {/* Stat */}
              <div className="mb-4">
                <span className="font-serif text-4xl text-gradient-rose">{feature.stat}</span>
                <p className="text-[0.65rem] tracking-[0.2em] uppercase text-warm-gray/60 mt-1">
                  {feature.statLabel}
                </p>
              </div>

              {/* Content */}
              <h3 className="font-serif text-xl text-soft-black mb-3">{feature.title}</h3>
              <p className="text-warm-gray text-sm leading-relaxed">{feature.description}</p>

              {/* Bottom accent */}
              <div className="line-accent mx-auto mt-6 group-hover:w-20 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
