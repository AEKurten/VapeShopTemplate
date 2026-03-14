"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Star, Truck, ShieldCheck, RotateCcw, Package, Zap } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import ProductCard from "@/components/ProductCard";
import LoadingScreen from "@/components/LoadingScreen";
import SmokeParticles from "@/components/SmokeParticles";
import { getFeaturedProducts, categories } from "@/lib/products";

// ── Reusable section label ──────────────────────────────────────────
function SectionLabel({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <div className="h-[1px] w-6 bg-vapor-500/60" />
      <span className="text-vapor-400 text-[10px] tracking-[0.35em] uppercase font-sans">{text}</span>
    </div>
  );
}

// ── Trust / social proof data ───────────────────────────────────────
const trustStats = [
  { value: "50,000+", label: "Happy Customers" },
  { value: "4.9 / 5", label: "Average Rating" },
  { value: "500+", label: "Products Stocked" },
  { value: "Free", label: "Delivery over R500" },
];

// ── Why buy features ────────────────────────────────────────────────
const features = [
  { icon: Truck,       title: "Free Delivery on R500+",  description: "On all orders over R500. Discreet, secure packaging to major SA cities." },
  { icon: ShieldCheck, title: "TPEDCA Compliant",        description: "Every product meets the Control of Tobacco Products and Electronic Delivery Systems Act 4 of 2022." },
  { icon: Package,     title: "Authentic Brands",        description: "100% genuine products sourced directly from verified manufacturers." },
  { icon: RotateCcw,   title: "30-Day Returns",          description: "Not happy? Return any unopened product within 30 days, no questions." },
];

// ── Mock testimonials ───────────────────────────────────────────────
const reviews = [
  {
    name: "Jamie T.",
    location: "Cape Town",
    rating: 5,
    text: "Best vape shop I've found online. Quick delivery, great prices and the Elf Bar selection is massive. Won't go anywhere else now.",
  },
  {
    name: "Sarah K.",
    location: "Johannesburg",
    rating: 5,
    text: "Switched from a local shop and honestly it's so much better. Bigger choice, better prices, and my order arrived the next day.",
  },
  {
    name: "Marcus R.",
    location: "Durban",
    rating: 5,
    text: "Tried three different vape sites before finding VaporCloud. The product quality and customer service is in another league.",
  },
];

export default function HomePage() {
  const [loading, setLoading] = useState(true);
  const featured = getFeaturedProducts();

  if (loading) {
    return <LoadingScreen onComplete={() => setLoading(false)} />;
  }

  return (
    <>
      {/* ① Hero — hook & primary CTA */}
      <HeroSection />

      {/* ② Trust Strip — immediate social proof after the hero */}
      <section className="bg-smoke-950 border-b border-smoke-800">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-smoke-800">
            {trustStats.map(({ value, label }, i) => (
              <motion.div
                key={label}
                className="flex flex-col items-center justify-center py-8 px-4 text-center"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
                <span className="font-display text-3xl sm:text-4xl text-vapor-300 tracking-wide leading-none mb-1">
                  {value}
                </span>
                <span className="text-smoke-500 text-[10px] tracking-[0.22em] uppercase font-sans">
                  {label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ③ Delivery Nudge Banner — urgency/incentive */}
      <div className="bg-vapor-600/10 border-b border-vapor-500/15 py-3 px-5">
        <p className="text-center text-vapor-300 text-xs font-sans tracking-[0.12em]">
          <Zap size={11} className="inline mr-1.5 mb-0.5 text-neon-400" />
          <strong>Free delivery</strong> on orders over R500 — Order before 2pm for same-day dispatch to major SA cities
        </p>
      </div>

      {/* ④ Featured Products — show the goods before anything else */}
      <section className="py-24 bg-smoke-950 relative overflow-hidden">
        <SmokeParticles count={8} className="opacity-35" />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-12"
          >
            <div>
              <SectionLabel text="Hand-picked for you" />
              <h2 className="font-display text-5xl sm:text-6xl text-white uppercase tracking-wide">
                Best{" "}
                <span className="gradient-text-vapor">Sellers</span>
              </h2>
            </div>
            <Link href="/products">
              <motion.span
                className="group inline-flex items-center gap-2 text-smoke-400 hover:text-vapor-300 text-xs font-sans tracking-[0.22em] uppercase transition-colors duration-300 border-b border-transparent hover:border-vapor-400/40 pb-px"
                whileHover={{ x: 2 }}
              >
                View All Products
                <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </motion.span>
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featured.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>

          {/* Inline CTA below products */}
          <motion.div
            className="mt-10 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <Link href="/products">
              <motion.button
                className="group relative overflow-hidden inline-flex items-center gap-2.5 px-9 py-3.5 border border-smoke-700 hover:border-vapor-500/50 text-smoke-400 hover:text-white text-xs font-sans tracking-[0.2em] uppercase transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                <span className="absolute inset-0 bg-vapor-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative">Browse All 500+ Products</span>
                <ArrowRight size={13} className="relative group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ⑤ Shop by Category */}
      <section className="py-20 bg-smoke-900 border-y border-smoke-800 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            <SectionLabel text="Browse by Category" />
            <h2 className="font-display text-4xl sm:text-5xl text-white uppercase tracking-wide">
              What are you{" "}
              <span className="gradient-text-vapor">looking for?</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.45 }}
              >
                <Link
                  href={`/products?category=${cat.id}`}
                  className="group flex flex-col items-center gap-3 py-6 px-3 bg-smoke-800/50 border border-smoke-700 hover:border-vapor-500/30 transition-all duration-350 text-center relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-vapor-500/4 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-350" />
                  <span className="text-2xl group-hover:scale-110 transition-transform duration-300 relative z-10">
                    {cat.icon}
                  </span>
                  <span className="text-smoke-400 group-hover:text-vapor-300 text-[10px] font-sans font-medium tracking-[0.15em] uppercase transition-colors duration-300 relative z-10 leading-tight">
                    {cat.name}
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ⑥ Why Buy Here — reassurance before checkout decision */}
      <section className="py-20 bg-smoke-950">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <SectionLabel text="Why VaporCloud" />
            <h2 className="font-display text-4xl sm:text-5xl text-white uppercase tracking-wide">
              The <span className="gradient-text-vapor">Smart Choice</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-smoke-800">
            {features.map(({ icon: Icon, title, description }, i) => (
              <motion.div
                key={title}
                className="bg-smoke-950 p-8 flex flex-col gap-4 group hover:bg-smoke-900 transition-colors duration-300"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <div className="w-10 h-10 border border-vapor-500/20 flex items-center justify-center bg-vapor-500/5 group-hover:border-vapor-500/40 group-hover:bg-vapor-500/10 transition-all duration-300">
                  <Icon size={18} className="text-vapor-400" />
                </div>
                <div>
                  <h3 className="text-white font-sans font-semibold text-sm mb-2">{title}</h3>
                  <p className="text-smoke-500 text-xs font-sans leading-relaxed">{description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ⑦ Customer Reviews — social proof before final CTA */}
      <section className="py-20 bg-smoke-900 border-y border-smoke-800 relative overflow-hidden">
        <SmokeParticles count={6} className="opacity-25" />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <SectionLabel text="Customer Reviews" />
            <h2 className="font-display text-4xl sm:text-5xl text-white uppercase tracking-wide">
              What People{" "}
              <span className="gradient-text-vapor">Are Saying</span>
            </h2>
            <div className="flex items-center justify-center gap-1.5 mt-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="text-ember-400 fill-ember-400" />
              ))}
              <span className="text-smoke-400 text-sm font-sans ml-2">4.9 out of 5 — 2,400+ reviews</span>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {reviews.map(({ name, location, rating, text }, i) => (
              <motion.div
                key={name}
                className="bg-smoke-800/40 border border-smoke-700 p-6 flex flex-col gap-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <div className="flex gap-0.5">
                  {[...Array(rating)].map((_, j) => (
                    <Star key={j} size={13} className="text-ember-400 fill-ember-400" />
                  ))}
                </div>
                <p className="text-smoke-300 text-sm font-sans leading-relaxed flex-1">&ldquo;{text}&rdquo;</p>
                <div>
                  <p className="text-white text-sm font-sans font-medium">{name}</p>
                  <p className="text-smoke-600 text-xs font-sans">{location}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ⑧ Final CTA — clear, urgent, conversion-focused */}
      <section className="py-28 relative overflow-hidden bg-smoke-950">
        <SmokeParticles count={6} className="opacity-25" />

        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] pointer-events-none"
          style={{ background: "radial-gradient(ellipse, rgba(139,92,246,0.09) 0%, transparent 65%)" }}
        />

        <div className="relative z-10 max-w-2xl mx-auto px-5 sm:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <SectionLabel text="Don't wait" />

            <h2 className="font-display text-[clamp(52px,9vw,96px)] text-white uppercase tracking-wide leading-none mb-4">
              Start Vaping
            </h2>
            <h2 className="font-display text-[clamp(52px,9vw,96px)] uppercase tracking-wide leading-none mb-8 gradient-text-vapor">
              Better Today
            </h2>

            <p className="text-smoke-400 text-base font-sans mb-3 max-w-md mx-auto leading-relaxed">
              Join 50,000+ South African vapers who&apos;ve switched to VaporCloud. Premium products, guaranteed.
            </p>

            {/* Delivery offer highlight */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-neon-500/8 border border-neon-500/20 mb-10">
              <Truck size={13} className="text-neon-400" />
              <span className="text-neon-300 text-xs font-sans tracking-wide">
                Free delivery on orders over <strong>R500</strong> to major SA cities
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/products">
                <motion.button
                  className="group relative overflow-hidden flex items-center justify-center gap-2.5 px-10 py-4 bg-vapor-600 text-white font-sans font-semibold text-sm tracking-[0.18em] uppercase shadow-2xl shadow-vapor-500/20 transition-all duration-300 w-full sm:w-auto"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-vapor-500 to-neon-500 opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                  <span className="relative flex items-center gap-2.5">
                    Shop Now
                    <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-300" />
                  </span>
                </motion.button>
              </Link>

              <Link href="/products?category=disposables">
                <motion.button
                  className="flex items-center justify-center gap-2 px-10 py-4 border border-smoke-700 hover:border-vapor-500/40 text-smoke-400 hover:text-white font-sans text-sm tracking-[0.18em] uppercase transition-all duration-300 w-full sm:w-auto"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Browse Disposables
                </motion.button>
              </Link>
            </div>

            <p className="text-smoke-700 text-[10px] font-sans tracking-wide mt-8 uppercase">
              Not for sale to persons under 18 · Contains nicotine, an addictive substance · TPEDCA Act 4 of 2022
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
