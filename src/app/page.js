"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SectionSlider from "@/components/SectionSlider";
import ProductGrid from "@/components/ProductGrid";
import VirtualTryOn from "@/components/VirtualTryOn";
import WhyChooseUs from "@/components/WhyChooseUs";
import InstaStory from "@/components/InstaStory";
import Footer from "@/components/Footer";

const moodItems = [
  {
    id: 10,
    title: "Evening Serenity Set",
    description: "Silk pajama set with hand-rolled hems. A ritual of comfort defined by quiet luxury.",
    price: "$480",
    image: "/images/fashion_editorial_3.png",
    tag: "Relaxed",
  },
  {
    id: 11,
    title: "The Morning Muse",
    description: "Cashmere-blend robe, oversized and indulgent. Start your day draped in softness.",
    price: "$620",
    image: "/images/closet_rack.png",
    tag: "Cozy",
  },
  {
    id: 12,
    title: "Cloud Walk Trousers",
    description: "Wide — flowing — effortless. Brushed cotton that moves like a whisper.",
    price: "$340",
    image: "/images/fashion_editorial_1.png",
    tag: "Effortless",
  },
  {
    id: 13,
    title: "Dusk Silk Camisole",
    description: "A bias-cut camisole in sunset blush. Delicate straps, Italian silk, pure ease.",
    price: "$280",
    image: "/images/product_accessories.png",
    tag: "Intimate",
  },
];

const featuredProducts = [
  { id: 20, name: "Ivory Silk Midi", category: "Dresses", price: "$680", image: "/images/fashion_editorial_1.png", badge: "Editor's Pick" },
  { id: 21, name: "Blush Envelope Bag", category: "Bags", price: "$420", image: "/images/category_bags.png", badge: null },
  { id: 22, name: "Gold Pearl Drops", category: "Jewelry", price: "$180", image: "/images/category_jewelry.png", badge: "New" },
  { id: 23, name: "Champagne Mules", category: "Shoes", price: "$360", image: "/images/category_shoes.png", badge: null },
  { id: 24, name: "Camel Wool Coat", category: "Outerwear", price: "$890", image: "/images/category_outerwear.png", badge: "Exclusive" },
];

const bestSellerProducts = [
  { id: 30, name: "The Silk Whisper Dress", category: "Dresses", price: "$560", image: "/images/hero_fashion.png", badge: "#1 Seller" },
  { id: 31, name: "Rose Atelier Blazer", category: "Outerwear", price: "$720", image: "/images/fashion_editorial_2.png", badge: "Trending" },
  { id: 32, name: "Pearl Statement Set", category: "Jewelry", price: "$240", image: "/images/category_jewelry.png", badge: null },
  { id: 33, name: "Champagne Clutch", category: "Bags", price: "$310", image: "/images/category_bags.png", badge: "Bestseller" },
  { id: 34, name: "Ivory Lace Top", category: "Tops", price: "$290", image: "/images/fashion_editorial_3.png", badge: null },
];

export default function Home() {
  return (
    <main className="flex-1">
      <Navbar />
      <Hero />

      {/* The Experience — Slider Section 1 */}
      <SectionSlider
        sectionId="experience"
        label="Curated Selection"
        title="The Experience"
        subtitle="Each piece is a whisper of intention — designed to move with you, crafted to endure beyond seasons."
        bgClass="bg-section-white"
      />

      {/* Shop by Category — Grid Section 1 */}
      <ProductGrid
        sectionId="shop"
        label="Explore"
        title="Shop by Category"
        bgClass="bg-section-pink"
      />

      {/* Your Mood — Slider Section 2 (Reversed) */}
      <SectionSlider
        sectionId="mood"
        label="Your Vibe"
        title="Your Mood"
        subtitle="Fashion as feeling — find pieces that match your energy, your moment, your essence."
        items={moodItems}
        reversed={true}
        bgClass="bg-section-white"
      />

      {/* Featured Category — Grid Section 2 */}
      <ProductGrid
        sectionId="featured"
        label="Hand-Picked"
        title="Featured Category"
        bgClass="bg-section-cream"
        products={featuredProducts}
      />

      {/* Virtual Try On */}
      <VirtualTryOn />

      {/* Best Seller — Grid Section 3 */}
      <ProductGrid
        sectionId="bestseller"
        label="Most Loved"
        title="Best Sellers"
        bgClass="bg-section-white"
        products={bestSellerProducts}
      />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Insta Story / Social Feed */}
      <InstaStory />

      <Footer />
    </main>
  );
}
