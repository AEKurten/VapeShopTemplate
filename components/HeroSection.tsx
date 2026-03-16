"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import SmokeParticles from "./SmokeParticles";
import SmokeButton from "./SmokeButton";
import dynamic from "next/dynamic";

const VapeModel3D = dynamic(() => import("./VapeModel3D"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-12 h-12 border-2 border-vapor-500/30 border-t-vapor-400 rounded-full animate-spin" />
    </div>
  ),
});

const stats = [
  { value: "500+", label: "Products" },
  { value: "50K+", label: "Customers" },
  { value: "4.9★", label: "Rating" },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-smoke-900">
      {/* Layered background atmosphere */}
      <div className="absolute inset-0 bg-hero-gradient pointer-events-none" />

      {/* Large ambient glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-vapor-500/8 blur-[130px] rounded-full pointer-events-none animate-glow-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-neon-500/6 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute top-1/4 left-1/6 w-[200px] h-[200px] bg-fuchsia-500/5 blur-[80px] rounded-full pointer-events-none" />

      {/* Smoke particles */}
      <SmokeParticles count={20} />

      {/* Scan line overlay */}
      <div className="absolute inset-0 scan-overlay pointer-events-none opacity-60" />

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-40 pb-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_560px] gap-8 lg:gap-16 items-center">

          {/* ── Left: Typography + CTAs ── */}
          <div>
            {/* Badge */}
            <motion.div
              className="badge-vapor mb-8 inline-flex"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-neon-400 animate-pulse-dot" />
              South Africa&apos;s Premier Vape Store
            </motion.div>

            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="display-xl text-white uppercase mb-2">
                Beat the
              </h1>
              <h1 className="display-xl uppercase mb-2 gradient-text-vapor">
                Unbeatable
              </h1>
            </motion.div>

            {/* Accent line */}
            <motion.div
              className="my-8 h-[1px] w-24 bg-gradient-to-r from-vapor-400 to-neon-400"
              initial={{ scaleX: 0, originX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            />

            {/* Subheading */}
            <motion.p
              className="text-smoke-300 text-lg leading-relaxed mb-10 max-w-md font-sans"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              Discover South Africa&apos;s most curated selection of premium vaping products.
              From sleek pod systems to bold e-liquids — crafted for those who demand the best.
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              <Link href="/products">
                <SmokeButton
                  variant="primary"
                  className="flex items-center gap-2.5 px-8 py-4 bg-vapor-600 text-white font-sans font-semibold text-sm tracking-wide shadow-xl shadow-vapor-500/25"
                >
                  Shop Now
                  <ArrowRight size={16} />
                </SmokeButton>
              </Link>

              <Link href="/products?category=disposables">
                <SmokeButton
                  variant="secondary"
                  className="flex items-center gap-2 px-8 py-4 border border-smoke-600 hover:border-vapor-500/50 text-smoke-300 hover:text-white font-sans font-medium text-sm tracking-wide bg-transparent transition-colors duration-300"
                >
                  View Disposables
                </SmokeButton>
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="flex gap-10 mt-14 pt-10 border-t border-white/6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              {stats.map(({ value, label }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + i * 0.1 }}
                >
                  <p className="font-display text-[42px] leading-none text-vapor-400 tracking-wide">
                    {value}
                  </p>
                  <p className="text-smoke-500 text-xs tracking-[0.2em] uppercase font-sans mt-1.5">
                    {label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* ── Right: 3D Device Showcase ── */}
          <motion.div
            className="flex items-center justify-center relative"
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Purple glow beneath */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-48 h-16 bg-vapor-500/25 blur-3xl rounded-full pointer-events-none" />
            <div className="absolute bottom-14 left-1/2 -translate-x-1/2 w-32 h-10 bg-neon-500/15 blur-2xl rounded-full pointer-events-none" />

            {/* 3D Canvas — fluid on mobile, fixed on desktop */}
            <div className="w-full max-w-[560px] h-[340px] sm:h-[460px] lg:h-[680px] bg-transparent">
              <VapeModel3D />
            </div>

            {/* Corner dots */}
            <div className="absolute top-8 right-8 w-2 h-2 bg-neon-400 rounded-full animate-pulse pointer-events-none" />
            <div className="absolute bottom-12 left-8 w-1.5 h-1.5 bg-vapor-400 rounded-full animate-pulse pointer-events-none" style={{ animationDelay: "1s" }} />
            <div className="absolute top-20 left-12 w-1 h-1 bg-ember-400 rounded-full animate-pulse pointer-events-none" style={{ animationDelay: "0.5s" }} />
          </motion.div>
        </div>
      </div>

      {/* Bottom: scroll indicator + legal */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3">
        <p className="text-smoke-600 text-[10px] tracking-[0.25em] uppercase font-sans">
          Not for sale to persons under 18 · Contains nicotine · TPEDCA Compliant
        </p>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={16} className="text-smoke-700" />
        </motion.div>
      </div>
    </section>
  );
}
