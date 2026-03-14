"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Shop" },
  { href: "/products?category=disposables", label: "Disposables" },
  { href: "/products?category=e-liquids", label: "E-Liquids" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { toggleCart, totalItems } = useCartStore();
  const itemCount = totalItems();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Nicotine warning — top strip */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-amber-500/8 border-b border-amber-500/15 py-1.5 px-4 text-center">
        <p className="text-amber-400/70 text-[10px] tracking-[0.18em] uppercase font-sans">
          ⚠ This product contains nicotine which is a highly addictive substance · Not for sale to persons under 18 · TPEDCA Compliant
        </p>
      </div>

      <motion.header
        className={`fixed top-[30px] left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-smoke-900/92 backdrop-blur-2xl border-b border-white/5 shadow-2xl shadow-black/40"
            : "bg-transparent"
        }`}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-center justify-between h-[60px]">

            {/* Logo */}
            <Link href="/" className="group flex items-center gap-3">
              <div className="relative">
                <div className="w-8 h-8 bg-gradient-to-br from-vapor-500 to-neon-500 flex items-center justify-center shadow-lg shadow-vapor-500/30 group-hover:shadow-vapor-500/50 transition-shadow duration-400">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <rect x="1" y="6" width="9" height="5" rx="2.5" fill="white" opacity="0.95"/>
                    <rect x="10" y="7" width="4" height="3" rx="1.5" fill="white" opacity="0.6"/>
                    <path d="M6 6 Q7 2 8 1 Q9 2 6 6" fill="white" opacity="0.5"/>
                    <path d="M5 6 Q6.5 3 7.5 2" stroke="white" strokeWidth="0.5" opacity="0.3"/>
                  </svg>
                </div>
                <div className="absolute inset-0 bg-vapor-500/40 blur-md -z-10 group-hover:bg-vapor-500/60 transition-colors duration-400" />
              </div>
              <span className="font-display text-[22px] tracking-[0.1em] text-white uppercase leading-none">
                Vapor<span className="text-vapor-400">Cloud</span>
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative px-4 py-2 text-[11px] font-sans font-medium tracking-[0.22em] uppercase text-smoke-300 hover:text-white transition-colors duration-300 group"
                >
                  {link.label}
                  <span className="absolute bottom-1 left-4 right-4 h-[1px] bg-gradient-to-r from-vapor-400 to-neon-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-350 origin-left" />
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Cart */}
              <motion.button
                onClick={toggleCart}
                className="relative flex items-center gap-2 px-4 py-2 text-smoke-300 hover:text-white transition-colors duration-300 group"
                whileTap={{ scale: 0.94 }}
              >
                <ShoppingBag size={18} />
                <span className="hidden sm:block text-[11px] tracking-[0.2em] uppercase font-sans">
                  Cart
                </span>
                {itemCount > 0 && (
                  <motion.span
                    key={itemCount}
                    className="absolute -top-0.5 -right-0.5 w-[18px] h-[18px] bg-vapor-500 text-white text-[9px] font-bold flex items-center justify-center rounded-full shadow-lg shadow-vapor-500/50"
                    initial={{ scale: 0, rotate: -30 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 600, damping: 20 }}
                  >
                    {itemCount > 9 ? "9+" : itemCount}
                  </motion.span>
                )}
              </motion.button>

              {/* Mobile toggle */}
              <button
                className="lg:hidden p-2 text-smoke-300 hover:text-white transition-colors"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-smoke-950/98 backdrop-blur-2xl flex flex-col pt-28 px-8 scan-overlay"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Background glow */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-vapor-500/6 blur-[100px] rounded-full pointer-events-none" />

            <nav className="flex flex-col gap-2 relative z-10">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={link.href}
                    className="group flex items-center gap-4 py-3 border-b border-white/5 hover:border-vapor-500/20 transition-colors duration-300"
                    onClick={() => setMobileOpen(false)}
                  >
                    <span className="text-smoke-600 text-xs font-mono w-6">
                      0{i + 1}
                    </span>
                    <span className="font-display text-4xl text-smoke-200 group-hover:text-white transition-colors duration-300 tracking-wider uppercase leading-none">
                      {link.label}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              className="mt-auto pb-10 relative z-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="border border-amber-500/15 px-4 py-3 bg-amber-500/5">
                <p className="text-amber-400/70 text-[10px] tracking-[0.2em] uppercase text-center">
                  ⚠ Contains nicotine · Not for sale to persons under 18
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
