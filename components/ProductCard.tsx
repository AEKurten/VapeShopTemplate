"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Check, Flame } from "lucide-react";
import { Product } from "@/lib/products";
import { useCartStore } from "@/store/useCartStore";
import { formatPrice } from "@/lib/utils";

// ── SVG device illustrations per category ──────────────────────────

function DisposableDevice() {
  return (
    <svg viewBox="0 0 80 210" fill="none" className="w-14 h-auto filter drop-shadow-[0_0_18px_rgba(139,92,246,0.55)]">
      {/* Mouthpiece */}
      <rect x="24" y="4" width="32" height="22" rx="11" fill="#5b21b6" opacity="0.92"/>
      <rect x="28" y="6" width="12" height="18" rx="6" fill="white" opacity="0.06"/>
      {/* Main body */}
      <rect x="16" y="24" width="48" height="166" rx="24" fill="#4c1d95" opacity="0.95"/>
      {/* Left sheen */}
      <rect x="18" y="26" width="14" height="162" rx="22 0 0 22" fill="white" opacity="0.07"/>
      {/* Grip lines */}
      {[80, 90, 100].map(y => (
        <rect key={y} x="16" y={y} width="48" height="1" rx="0.5" fill="white" opacity="0.05"/>
      ))}
      {/* LED */}
      <circle cx="40" cy="155" r="5" fill="#14b8a6" opacity="0.95"/>
      <circle cx="40" cy="155" r="9" fill="#14b8a6" opacity="0.18"/>
      {/* Bottom port */}
      <rect x="30" y="187" width="20" height="3" rx="1.5" fill="white" opacity="0.14"/>
    </svg>
  );
}

function PodKitDevice() {
  return (
    <svg viewBox="0 0 110 210" fill="none" className="w-24 h-auto filter drop-shadow-[0_0_20px_rgba(20,184,166,0.45)]">
      {/* Pod */}
      <rect x="31" y="8" width="48" height="50" rx="12" fill="#134e4a" opacity="0.9"/>
      <rect x="37" y="14" width="36" height="38" rx="8" fill="#14b8a6" opacity="0.08"/>
      <rect x="41" y="18" width="12" height="30" rx="4" fill="white" opacity="0.04"/>
      {/* Body */}
      <rect x="18" y="54" width="74" height="140" rx="10" fill="#0c2220" opacity="0.97"/>
      {/* Left sheen */}
      <rect x="18" y="54" width="22" height="140" rx="10 0 0 10" fill="white" opacity="0.028"/>
      {/* Screen */}
      <rect x="26" y="64" width="58" height="50" rx="5" fill="#14b8a6" opacity="0.13"/>
      <rect x="26" y="64" width="58" height="1" rx="0.5" fill="#14b8a6" opacity="0.3"/>
      <text x="55" y="93" textAnchor="middle" fontFamily="monospace" fontWeight="bold" fontSize="18" fill="#14b8a6" opacity="0.9">25W</text>
      <text x="55" y="106" textAnchor="middle" fontFamily="monospace" fontSize="8" fill="#5eead4" opacity="0.65">0.8Ω · TC</text>
      {/* Fire button */}
      <rect x="92" y="104" width="8" height="34" rx="4" fill="#1a3a38"/>
      {/* Vol buttons */}
      <rect x="10" y="108" width="8" height="14" rx="4" fill="#1a3a38"/>
      <rect x="10" y="128" width="8" height="14" rx="4" fill="#1a3a38"/>
      {/* Bottom port */}
      <rect x="45" y="190" width="20" height="3" rx="1.5" fill="white" opacity="0.1"/>
    </svg>
  );
}

function ELiquidDevice() {
  return (
    <svg viewBox="0 0 100 200" fill="none" className="w-20 h-auto filter drop-shadow-[0_0_20px_rgba(249,115,22,0.4)]">
      {/* Cap */}
      <rect x="33" y="6" width="34" height="22" rx="5" fill="#431407" opacity="0.95"/>
      <rect x="37" y="10" width="10" height="14" rx="3" fill="white" opacity="0.05"/>
      {/* Neck */}
      <rect x="40" y="26" width="20" height="26" rx="4" fill="#7c2d12" opacity="0.88"/>
      {/* Bottle body */}
      <rect x="18" y="50" width="64" height="138" rx="14" fill="#c2410c" opacity="0.72"/>
      {/* Liquid fill */}
      <rect x="18" y="110" width="64" height="78" rx="0 0 14 14" fill="#f97316" opacity="0.38"/>
      {/* Liquid surface ripple */}
      <path d="M18 112 Q36 108 50 112 Q64 116 82 112" stroke="#fb923c" strokeWidth="1.5" fill="none" opacity="0.3"/>
      {/* Label */}
      <rect x="26" y="60" width="48" height="76" rx="5" fill="white" opacity="0.07"/>
      <rect x="32" y="68" width="36" height="3" rx="1.5" fill="white" opacity="0.22"/>
      <rect x="34" y="77" width="32" height="2" rx="1" fill="white" opacity="0.13"/>
      <rect x="32" y="84" width="36" height="2" rx="1" fill="white" opacity="0.13"/>
      <rect x="34" y="91" width="28" height="2" rx="1" fill="white" opacity="0.1"/>
      <rect x="32" y="99" width="36" height="2" rx="1" fill="white" opacity="0.08"/>
      {/* Left sheen */}
      <rect x="18" y="50" width="16" height="138" rx="14 0 0 14" fill="white" opacity="0.05"/>
    </svg>
  );
}

function ModDevice() {
  return (
    <svg viewBox="0 0 130 225" fill="none" className="w-28 h-auto filter drop-shadow-[0_0_24px_rgba(139,92,246,0.38)]">
      {/* Atomizer/tank */}
      <rect x="44" y="6" width="52" height="44" rx="9" fill="#18181b" opacity="0.95"/>
      <rect x="52" y="12" width="36" height="32" rx="6" fill="#27272a" opacity="0.55"/>
      <rect x="58" y="16" width="10" height="24" rx="3" fill="white" opacity="0.03"/>
      {/* Body */}
      <rect x="22" y="48" width="96" height="164" rx="9" fill="#141416" opacity="0.98"/>
      {/* Left sheen */}
      <rect x="22" y="48" width="28" height="164" rx="9 0 0 9" fill="white" opacity="0.02"/>
      {/* Screen */}
      <rect x="32" y="58" width="76" height="64" rx="5" fill="#8b5cf6" opacity="0.15"/>
      <rect x="32" y="58" width="76" height="1" rx="0.5" fill="#8b5cf6" opacity="0.35"/>
      <text x="70" y="92" textAnchor="middle" fontFamily="monospace" fontWeight="bold" fontSize="24" fill="#a78bfa" opacity="0.95">80W</text>
      <text x="70" y="109" textAnchor="middle" fontFamily="monospace" fontSize="8" fill="#7c3aed" opacity="0.75">0.4Ω · TC MODE</text>
      {/* Fire button */}
      <rect x="118" y="100" width="9" height="38" rx="4.5" fill="#27272a"/>
      {/* Vol buttons */}
      <rect x="13" y="104" width="9" height="16" rx="4.5" fill="#27272a"/>
      <rect x="13" y="126" width="9" height="16" rx="4.5" fill="#27272a"/>
      {/* Vents */}
      <circle cx="50" cy="200" r="3.5" fill="#09090b"/>
      <circle cx="70" cy="200" r="3.5" fill="#09090b"/>
      <circle cx="90" cy="200" r="3.5" fill="#09090b"/>
      {/* USB */}
      <rect x="57" y="208" width="26" height="4" rx="2" fill="white" opacity="0.07"/>
    </svg>
  );
}

function AccessoriesDevice() {
  return (
    <svg viewBox="0 0 160 150" fill="none" className="w-32 h-auto filter drop-shadow-[0_0_16px_rgba(20,184,166,0.3)]">
      {/* Case body */}
      <rect x="8" y="28" width="144" height="96" rx="12" fill="#042f2e" opacity="0.96"/>
      {/* Case lid line */}
      <rect x="8" y="28" width="144" height="7" rx="6" fill="white" opacity="0.055"/>
      {/* Handle */}
      <path d="M54 28 Q80 10 106 28" stroke="#065f46" strokeWidth="11" strokeLinecap="round" fill="none"/>
      <path d="M54 28 Q80 10 106 28" stroke="#14b8a6" strokeWidth="1" strokeLinecap="round" fill="none" opacity="0.4"/>
      {/* Zipper line */}
      <rect x="8" y="74" width="144" height="1.5" fill="#14b8a6" opacity="0.2"/>
      <circle cx="80" cy="74" r="5.5" fill="#14b8a6" opacity="0.55"/>
      <circle cx="80" cy="74" r="2.5" fill="#14b8a6" opacity="0.8"/>
      {/* Tools - top */}
      <rect x="22" y="38" width="5" height="28" rx="2.5" fill="white" opacity="0.14"/>
      <rect x="33" y="34" width="5" height="32" rx="2.5" fill="white" opacity="0.14"/>
      <rect x="44" y="38" width="5" height="28" rx="2.5" fill="#14b8a6" opacity="0.32"/>
      <rect x="55" y="36" width="7" height="30" rx="3.5" fill="white" opacity="0.1"/>
      {/* Wire spool */}
      <circle cx="114" cy="52" r="18" fill="none" stroke="white" strokeWidth="3" opacity="0.12"/>
      <circle cx="114" cy="52" r="10" fill="none" stroke="white" strokeWidth="2" opacity="0.09"/>
      <circle cx="114" cy="52" r="4" fill="white" opacity="0.07"/>
      {/* Bottom coils */}
      {[0,1,2,3].map(i => (
        <rect key={i} x={22 + i * 32} y="84" width="22" height="26" rx="4" fill="#14b8a6" opacity="0.11"/>
      ))}
    </svg>
  );
}

function CoilDevice() {
  return (
    <svg viewBox="0 0 120 190" fill="none" className="w-24 h-auto filter drop-shadow-[0_0_20px_rgba(99,102,241,0.45)]">
      {[0, 1, 2, 3, 4].map(i => (
        <g key={i}>
          {/* Coil body */}
          <rect x="18" y={12 + i * 34} width="84" height="24" rx="5" fill="#312e81" opacity={0.96 - i * 0.1}/>
          {/* Cotton left */}
          <rect x="18" y={16 + i * 34} width="9" height="16" rx="2.5" fill="white" opacity="0.18"/>
          {/* Cotton right */}
          <rect x="93" y={16 + i * 34} width="9" height="16" rx="2.5" fill="white" opacity="0.18"/>
          {/* Winding lines */}
          {[0, 1, 2, 3, 4, 5, 6].map(j => (
            <rect key={j} x={31 + j * 9} y={15 + i * 34} width="2" height="18" rx="1" fill="#818cf8" opacity="0.18"/>
          ))}
          {/* Active glow on 3rd coil */}
          {i === 2 && (
            <rect x="18" y={12 + i * 34} width="84" height="24" rx="5" fill="#6366f1" opacity="0.14"/>
          )}
        </g>
      ))}
    </svg>
  );
}

// ── Per-category gradient + device config ──────────────────────────
const categoryConfig: Record<string, { bg: string; smokeColor: string; device: React.ReactNode }> = {
  disposables: {
    bg: "radial-gradient(ellipse at 50% 25%, rgba(109,40,217,0.38) 0%, transparent 65%), linear-gradient(180deg, #120820 0%, #08080b 100%)",
    smokeColor: "rgba(139,92,246,0.25)",
    device: <DisposableDevice />,
  },
  "pod-kits": {
    bg: "radial-gradient(ellipse at 50% 25%, rgba(15,118,110,0.38) 0%, transparent 65%), linear-gradient(180deg, #041a18 0%, #08080b 100%)",
    smokeColor: "rgba(20,184,166,0.2)",
    device: <PodKitDevice />,
  },
  "e-liquids": {
    bg: "radial-gradient(ellipse at 50% 35%, rgba(194,65,12,0.38) 0%, transparent 65%), linear-gradient(180deg, #1c0d06 0%, #08080b 100%)",
    smokeColor: "rgba(249,115,22,0.2)",
    device: <ELiquidDevice />,
  },
  mods: {
    bg: "radial-gradient(ellipse at 50% 25%, rgba(63,63,70,0.55) 0%, transparent 65%), linear-gradient(180deg, #101012 0%, #08080b 100%)",
    smokeColor: "rgba(139,92,246,0.2)",
    device: <ModDevice />,
  },
  accessories: {
    bg: "radial-gradient(ellipse at 50% 30%, rgba(4,120,87,0.32) 0%, transparent 65%), linear-gradient(180deg, #031a14 0%, #08080b 100%)",
    smokeColor: "rgba(20,184,166,0.18)",
    device: <AccessoriesDevice />,
  },
  coils: {
    bg: "radial-gradient(ellipse at 50% 25%, rgba(79,70,229,0.38) 0%, transparent 65%), linear-gradient(180deg, #0e0c2a 0%, #08080b 100%)",
    smokeColor: "rgba(99,102,241,0.25)",
    device: <CoilDevice />,
  },
};

function CategoryVisual({ category }: { category: string }) {
  const cfg = categoryConfig[category] ?? categoryConfig["disposables"];
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden" style={{ background: cfg.bg }}>
      {/* Subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.022]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      {/* Animated smoke wisps */}
      {[0, 1, 2].map(i => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: `${32 + i * 14}%`,
            top: "10%",
            width: 7 + i * 4,
            height: 7 + i * 4,
            background: cfg.smokeColor,
          }}
          animate={{ y: [-8, -70 - i * 18], opacity: [0.6, 0], scale: [1, 2.5 + i * 0.6] }}
          transition={{ duration: 3 + i * 0.9, delay: i * 1.2, repeat: Infinity, ease: "easeOut" }}
        />
      ))}

      {/* Device */}
      <div className="relative z-10 flex items-center justify-center py-5">
        {cfg.device}
      </div>

      {/* Category watermark */}
      <div className="absolute bottom-3 inset-x-0 flex justify-center pointer-events-none">
        <span className="text-white/14 text-[8px] tracking-[0.45em] uppercase font-mono">
          {category.replace("-", " ")}
        </span>
      </div>
    </div>
  );
}

// ── Main component ──────────────────────────────────────────────────

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [added, setAdded] = useState(false);
  const [hovered, setHovered] = useState(false);
  const { addItem } = useCartStore();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!product.inStock) return;
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link href={`/products/${product.id}`}>
        <motion.article
          className="group relative bg-smoke-900/70 border border-white/6 overflow-hidden cursor-pointer transition-all duration-400"
          onHoverStart={() => setHovered(true)}
          onHoverEnd={() => setHovered(false)}
          whileHover={{ y: -5 }}
          transition={{ duration: 0.3 }}
          style={{
            boxShadow: hovered
              ? "0 0 0 1px rgba(139,92,246,0.22), 0 24px 64px rgba(0,0,0,0.65)"
              : "none",
          }}
        >
          {/* ── Visual area ── */}
          <div className="relative h-60 overflow-hidden">
            <CategoryVisual category={product.category} />

            {/* Top badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-20">
              {product.isNew && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-neon-500 text-smoke-900 text-[9px] font-bold tracking-[0.2em] uppercase font-sans">
                  <Flame size={8} />NEW
                </span>
              )}
              {discount && (
                <span className="px-2 py-0.5 bg-red-600 text-white text-[9px] font-bold tracking-[0.15em] uppercase font-sans">
                  -{discount}%
                </span>
              )}
            </div>

            {/* Age badge */}
            {product.ageRestricted && (
              <span className="absolute top-3 right-3 z-20 text-[9px] tracking-[0.15em] text-amber-400/70 bg-smoke-900/80 border border-amber-500/20 px-1.5 py-0.5 font-sans">
                18+
              </span>
            )}

            {/* Out of stock */}
            {!product.inStock && (
              <div className="absolute inset-0 z-20 bg-smoke-900/75 flex items-center justify-center backdrop-blur-[1px]">
                <span className="text-smoke-300 text-xs font-sans tracking-[0.2em] uppercase border border-smoke-600 bg-smoke-800/90 px-4 py-2">
                  Out of Stock
                </span>
              </div>
            )}

            {/* Add to cart slide-up */}
            <AnimatePresence>
              {hovered && product.inStock && (
                <motion.button
                  onClick={handleAddToCart}
                  className={`absolute bottom-0 left-0 right-0 z-20 py-3 flex items-center justify-center gap-2 font-sans text-xs font-semibold tracking-[0.18em] uppercase transition-colors duration-300 ${
                    added ? "bg-neon-500 text-smoke-900" : "bg-vapor-600 hover:bg-vapor-500 text-white"
                  }`}
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "100%" }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                  {added ? <><Check size={13} /> Added</> : <><ShoppingBag size={13} /> Add to Cart</>}
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          {/* ── Content ── */}
          <div className="p-4">
            <p className="text-smoke-600 text-[9px] font-sans font-medium tracking-[0.28em] uppercase mb-1.5">
              {product.brand}
            </p>
            <h3 className="text-smoke-100 font-sans font-medium text-sm leading-snug mb-3 group-hover:text-white transition-colors duration-300 line-clamp-2">
              {product.name}
            </h3>

            <div className="flex items-center justify-between gap-2">
              {/* Stars */}
              <div className="flex items-center gap-1">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path
                        d="M5 1l1.2 2.4 2.7.4-1.95 1.9.46 2.66L5 7.1 2.6 8.4l.46-2.66L1.1 3.84l2.7-.44z"
                        fill={i < Math.floor(product.rating) ? "#fb923c" : "rgba(255,255,255,0.12)"}
                      />
                    </svg>
                  ))}
                </div>
                <span className="text-smoke-600 text-[9px] font-sans">({product.reviewCount})</span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-1.5">
                <span className="text-vapor-300 font-sans font-bold text-base leading-none">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-smoke-600 text-xs line-through font-sans">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Hover accent line */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-vapor-400 to-neon-400"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: hovered ? 1 : 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </motion.article>
      </Link>
    </motion.div>
  );
}
