"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import SmokeParticles from "./SmokeParticles";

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
        <div className="grid lg:grid-cols-[1fr_440px] gap-16 items-center">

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
                Elevate
              </h1>
              <h1 className="display-xl uppercase mb-2 gradient-text-vapor">
                Your Vaping
              </h1>
              <h1 className="display-xl text-white uppercase">
                Experience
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
                <motion.button
                  className="group relative overflow-hidden flex items-center gap-2.5 px-8 py-4 bg-vapor-600 text-white font-sans font-semibold text-sm tracking-wide transition-all duration-300 shadow-xl shadow-vapor-500/25"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                >
                  {/* Hover gradient overlay */}
                  <span className="absolute inset-0 bg-gradient-to-r from-vapor-500 to-neon-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <span className="relative flex items-center gap-2.5">
                    Shop Now
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                  </span>
                </motion.button>
              </Link>

              <Link href="/products?category=disposables">
                <motion.button
                  className="flex items-center gap-2 px-8 py-4 border border-smoke-600 hover:border-vapor-500/50 text-smoke-300 hover:text-white font-sans font-medium text-sm tracking-wide transition-all duration-300 bg-transparent"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                >
                  View Disposables
                </motion.button>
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

          {/* ── Right: Device Showcase ── */}
          <motion.div
            className="hidden lg:flex items-center justify-center relative"
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Rotating background ring */}
            <motion.div
              className="absolute w-80 h-80 border border-vapor-500/10 rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute w-64 h-64 border border-neon-500/8 rounded-full"
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            />

            {/* Main floating device */}
            <motion.div
              className="relative"
              animate={{ y: [0, -18, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Glow underneath */}
              <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-40 h-12 bg-vapor-500/30 blur-2xl rounded-full" />

              {/* Device body */}
              <div className="relative w-44 h-[380px]">
                {/* Body gradient */}
                <div className="absolute inset-0 rounded-[40px] bg-gradient-to-b from-smoke-600 via-smoke-700 to-smoke-800 border border-smoke-500/40 shadow-2xl shadow-black/60" />

                {/* Inner sheen */}
                <div className="absolute inset-[1px] rounded-[39px] bg-gradient-to-br from-white/5 via-transparent to-transparent" />

                {/* Display screen */}
                <div className="absolute top-7 left-5 right-5 h-24 rounded-2xl overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-vapor-500/20 to-neon-500/15 border border-vapor-500/20" />
                  <div className="absolute inset-0 scan-overlay opacity-50" />
                  <div className="relative z-10 flex flex-col items-center justify-center h-full">
                    <p className="text-neon-400 text-[9px] font-mono tracking-[0.3em] uppercase mb-1">Power</p>
                    <p className="text-white text-2xl font-mono font-bold text-glow-purple">25W</p>
                    <p className="text-vapor-300 text-[9px] font-mono mt-1">0.8Ω · TC Mode</p>
                  </div>
                </div>

                {/* Brand strip */}
                <div className="absolute top-[140px] left-5 right-5 flex items-center justify-center">
                  <span className="font-display text-[11px] tracking-[0.4em] text-smoke-400 uppercase">
                    VaporCloud
                  </span>
                </div>

                {/* Center logo area */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full border border-smoke-500/30 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-vapor-600/30 to-neon-600/20 border border-vapor-500/20 flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-vapor-400/60 animate-pulse" />
                  </div>
                </div>

                {/* Fire button — right side */}
                <div className="absolute right-0 top-1/3 w-2.5 h-20 bg-gradient-to-b from-smoke-500 to-smoke-600 rounded-l-full border-l border-smoke-400/20 shadow-inner" />

                {/* Vol buttons — left side */}
                <div className="absolute left-0 top-[35%] w-2 h-10 bg-gradient-to-b from-smoke-500 to-smoke-600 rounded-r-full" />
                <div className="absolute left-0 top-[50%] w-2 h-8 bg-gradient-to-b from-smoke-500 to-smoke-600 rounded-r-full" />

                {/* Mouthpiece */}
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-14 h-10 rounded-t-3xl bg-gradient-to-b from-smoke-600 to-smoke-700 border border-smoke-500/30 shadow-inner" />

                {/* Connector port */}
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-6 h-3 rounded-b-lg bg-smoke-800 border border-smoke-700" />
              </div>

              {/* Smoke wisps from mouthpiece */}
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-full"
                  style={{
                    left: `${38 + i * 8}%`,
                    top: "-55px",
                    width: `${8 + i * 4}px`,
                    height: `${8 + i * 4}px`,
                    background: `radial-gradient(circle, rgba(139,92,246,${0.25 - i * 0.04}) 0%, transparent 70%)`,
                  }}
                  animate={{
                    y: [-5, -90 - i * 20],
                    x: [(i - 1.5) * 5, (i - 1.5) * 25],
                    opacity: [0.5, 0],
                    scale: [1, 3 + i],
                  }}
                  transition={{
                    duration: 3 + i * 0.7,
                    delay: i * 0.9,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                />
              ))}
            </motion.div>

            {/* Corner decorative elements */}
            <div className="absolute top-8 right-8 w-2 h-2 bg-neon-400 rounded-full animate-pulse" />
            <div className="absolute bottom-12 left-8 w-1.5 h-1.5 bg-vapor-400 rounded-full animate-pulse" style={{ animationDelay: "1s" }} />
            <div className="absolute top-20 left-12 w-1 h-1 bg-ember-400 rounded-full animate-pulse" style={{ animationDelay: "0.5s" }} />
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
