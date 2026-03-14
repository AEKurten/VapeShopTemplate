"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, ShoppingBag, Trash2 } from "lucide-react";
import Link from "next/link";
import { useCartStore } from "@/store/useCartStore";
import { formatPrice } from "@/lib/utils";

export default function CartSidebar() {
  const { isOpen, closeCart, items, removeItem, updateQuantity, totalPrice } = useCartStore();
  const total = totalPrice();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-60 bg-smoke-950/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />

          {/* Sidebar */}
          <motion.aside
            className="fixed top-0 right-0 bottom-0 z-[70] w-full max-w-[360px] bg-smoke-900 border-l border-white/6 flex flex-col shadow-2xl shadow-black/60"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 38 }}
          >
            {/* Top accent */}
            <div className="h-[2px] bg-gradient-to-r from-vapor-500 via-neon-400 to-vapor-500 flex-none" />

            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/6 flex-none">
              <div className="flex items-center gap-3">
                <ShoppingBag size={17} className="text-vapor-400" />
                <h2 className="font-display text-xl tracking-[0.12em] text-white uppercase">
                  Your Cart
                </h2>
                {items.length > 0 && (
                  <span className="px-2 py-0.5 bg-vapor-600/20 border border-vapor-500/25 text-vapor-300 text-[9px] tracking-[0.15em] font-sans">
                    {items.length} item{items.length !== 1 ? "s" : ""}
                  </span>
                )}
              </div>
              <button
                onClick={closeCart}
                className="p-1.5 text-smoke-500 hover:text-white transition-colors border border-transparent hover:border-white/10 hover:bg-white/5"
              >
                <X size={16} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-16">
                  <ShoppingBag size={40} className="text-smoke-700 mb-5" />
                  <p className="font-display text-2xl text-smoke-500 uppercase tracking-wider mb-1">
                    Empty Cart
                  </p>
                  <p className="text-smoke-700 text-sm font-sans mb-8">
                    Add some products to get started
                  </p>
                  <Link
                    href="/products"
                    onClick={closeCart}
                    className="px-6 py-3 bg-vapor-600 hover:bg-vapor-500 text-white text-xs font-sans font-semibold tracking-[0.2em] uppercase transition-colors duration-300"
                  >
                    Browse Products
                  </Link>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {items.map((item) => (
                    <motion.div
                      key={`${item.product.id}-${item.selectedFlavor}-${item.selectedStrength}`}
                      className="bg-smoke-800/50 border border-white/5 p-4 flex gap-3"
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 30, height: 0, padding: 0, margin: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-sm font-sans font-medium truncate leading-snug">
                          {item.product.name}
                        </p>
                        <p className="text-smoke-600 text-[9px] tracking-[0.15em] uppercase font-sans mt-0.5">
                          {item.product.brand}
                        </p>
                        {item.selectedFlavor && (
                          <p className="text-smoke-500 text-xs font-sans mt-1">
                            {item.selectedFlavor}
                          </p>
                        )}
                        {item.selectedStrength && (
                          <p className="text-smoke-500 text-xs font-sans">
                            {item.selectedStrength}
                          </p>
                        )}
                        <p className="text-vapor-300 text-sm font-sans font-semibold mt-2">
                          {formatPrice(item.product.price)}
                        </p>
                      </div>

                      {/* Controls */}
                      <div className="flex flex-col items-end justify-between">
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="p-1 text-smoke-600 hover:text-red-400 transition-colors"
                        >
                          <Trash2 size={13} />
                        </button>

                        <div className="flex items-center border border-white/8">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="w-7 h-7 flex items-center justify-center text-smoke-400 hover:text-white hover:bg-white/5 transition-colors"
                          >
                            <Minus size={11} />
                          </button>
                          <span className="w-8 text-white text-xs font-mono text-center border-x border-white/8 h-7 flex items-center justify-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="w-7 h-7 flex items-center justify-center text-smoke-400 hover:text-white hover:bg-white/5 transition-colors"
                          >
                            <Plus size={11} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-5 border-t border-white/6 space-y-4 flex-none">
                {/* Subtotal */}
                <div className="flex items-center justify-between py-1">
                  <span className="text-smoke-400 text-sm font-sans">Subtotal</span>
                  <span className="font-display text-2xl text-white tracking-wide">
                    {formatPrice(total)}
                  </span>
                </div>

                <p className="text-smoke-700 text-[10px] font-sans tracking-wide">
                  Shipping and taxes calculated at checkout
                </p>

                {/* Checkout button */}
                <motion.button
                  className="group relative w-full py-4 bg-vapor-600 text-white font-sans font-semibold text-sm tracking-[0.18em] uppercase overflow-hidden shadow-xl shadow-vapor-500/20 transition-all duration-300"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-vapor-500 to-neon-500 opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                  <span className="relative">Proceed to Checkout</span>
                </motion.button>

                <button
                  onClick={closeCart}
                  className="w-full py-2.5 text-smoke-500 hover:text-smoke-300 text-xs font-sans tracking-[0.18em] uppercase transition-colors duration-300"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
