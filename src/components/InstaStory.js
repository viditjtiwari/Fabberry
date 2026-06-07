"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const stories = [
  { id: 1, image: "/images/insta_story_1.png", label: "Café Mood", username: "@fabberry" },
  { id: 2, image: "/images/insta_story_2.png", label: "Silk Details", username: "@studio" },
  { id: 3, image: "/images/insta_story_3.png", label: "Pearl Glow", username: "@atelier" },
  { id: 4, image: "/images/insta_story_4.png", label: "Essentials", username: "@editorial" },
  { id: 5, image: "/images/insta_story_5.png", label: "Golden Hour", username: "@lookbook" },
  { id: 6, image: "/images/fashion_editorial_1.png", label: "Linen Day", username: "@fabberry" },
  { id: 7, image: "/images/hero_fashion.png", label: "The Whisper", username: "@studio" },
];

export default function InstaStory() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="py-24 lg:py-32 bg-section-white relative overflow-hidden" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-end justify-between mb-14"
        >
          <div>
            <span className="section-label">Community</span>
            <h2 className="section-title text-4xl md:text-5xl mt-3">Insta-Story</h2>
            <p className="font-elegant text-base text-warm-gray mt-3 max-w-sm">
              Moments from our world — curated looks, behind-the-scenes, and community inspiration.
            </p>
          </div>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 text-[0.75rem] tracking-[0.12em] uppercase text-warm-gray hover:text-rose-deep transition-colors group"
          >
            Follow @fabberry
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="group-hover:translate-x-1 transition-transform">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>
        </motion.div>

        {/* Stories Row */}
        <div className="flex gap-5 overflow-x-auto hide-scrollbar pb-4">
          {stories.map((story, index) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
                delay: index * 0.08,
              }}
              whileHover={{ y: -6, scale: 1.03 }}
              className="flex-shrink-0 cursor-pointer group"
            >
              {/* Story Circle / Card */}
              <div className="relative">
                {/* Gradient ring */}
                <div className="w-28 h-28 lg:w-32 lg:h-32 rounded-full p-[3px] bg-gradient-to-tr from-rose-deep via-rose-muted to-gold-accent">
                  <div className="w-full h-full rounded-full p-[3px] bg-offwhite">
                    <div className="w-full h-full rounded-full overflow-hidden relative">
                      <Image
                        src={story.image}
                        alt={story.label}
                        fill
                        className="img-cover group-hover:scale-110 transition-transform duration-700"
                        sizes="128px"
                      />
                    </div>
                  </div>
                </div>

                {/* Active dot */}
                <div className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-gradient-to-r from-rose-deep to-rose-muted border-2 border-offwhite" />
              </div>

              {/* Label */}
              <div className="text-center mt-3">
                <p className="text-[0.7rem] font-medium text-soft-black">{story.label}</p>
                <p className="text-[0.6rem] text-warm-gray/50">{story.username}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Gallery Grid (below stories) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14"
        >
          {stories.slice(0, 4).map((story, index) => (
            <motion.div
              key={`grid-${story.id}`}
              whileHover={{ scale: 0.97 }}
              className="relative aspect-square rounded-2xl overflow-hidden group cursor-pointer"
            >
              <Image
                src={story.image}
                alt={story.label}
                fill
                className="img-cover group-hover:scale-110 transition-transform duration-700"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-soft-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Hover content */}
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <p className="text-white text-sm font-medium">{story.label}</p>
                <p className="text-white/60 text-xs">{story.username}</p>
              </div>

              {/* Instagram icon */}
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="glass-card w-8 h-8 rounded-full flex items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <circle cx="12" cy="12" r="5" />
                    <circle cx="17.5" cy="6.5" r="1" />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
