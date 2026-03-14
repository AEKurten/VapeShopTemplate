"use client";

import { motion } from "framer-motion";
import { useAgeStore } from "@/store/useAgeStore";

export default function AgeDenied() {
  const { denied } = useAgeStore();

  if (!denied) return null;

  return (
    <div className="fixed inset-0 z-[95] flex items-center justify-center bg-smoke-950 overflow-hidden">
      {/* Grain */}
      <div className="absolute inset-0 scan-overlay pointer-events-none" />

      {/* Subtle glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(239,68,68,0.06) 0%, transparent 65%)" }}
      />

      {/* Corner accents */}
      <div className="absolute top-8 left-8 w-10 h-10 border-l border-t border-white/6 pointer-events-none" />
      <div className="absolute top-8 right-8 w-10 h-10 border-r border-t border-white/6 pointer-events-none" />
      <div className="absolute bottom-8 left-8 w-10 h-10 border-l border-b border-white/6 pointer-events-none" />
      <div className="absolute bottom-8 right-8 w-10 h-10 border-r border-b border-white/6 pointer-events-none" />

      <motion.div
        className="relative z-10 text-center max-w-sm mx-6"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Big restricted number */}
        <motion.div
          className="font-display leading-none text-red-500/20 mb-2 select-none"
          style={{ fontSize: "clamp(100px,25vw,160px)" }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          ✕
        </motion.div>

        {/* Divider */}
        <div className="h-[1px] w-12 bg-red-500/30 mx-auto mb-6" />

        <h2 className="font-display text-4xl text-white uppercase tracking-wider mb-4">
          Access Restricted
        </h2>
        <p className="text-smoke-400 text-sm font-sans leading-relaxed mb-3">
          You must be 18 or over to access this website. Our products are not suitable for minors.
        </p>
        <p className="text-smoke-700 text-xs font-sans">
          If you believe this is an error, please contact your local retailer.
        </p>
      </motion.div>
    </div>
  );
}
