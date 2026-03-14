"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useAgeStore } from "@/store/useAgeStore";

export default function AgeVerification() {
  const { verified, denied, verify, deny } = useAgeStore();

  if (verified || denied) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[90] flex items-center justify-center overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Dark backdrop with grain */}
        <div className="absolute inset-0 bg-smoke-950/98 backdrop-blur-sm scan-overlay" />

        {/* Ambient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 65%)" }}
        />

        {/* Corner accents */}
        <div className="absolute top-8 left-8 w-10 h-10 border-l border-t border-vapor-500/20 pointer-events-none" />
        <div className="absolute top-8 right-8 w-10 h-10 border-r border-t border-vapor-500/20 pointer-events-none" />
        <div className="absolute bottom-8 left-8 w-10 h-10 border-l border-b border-vapor-500/20 pointer-events-none" />
        <div className="absolute bottom-8 right-8 w-10 h-10 border-r border-b border-vapor-500/20 pointer-events-none" />

        {/* Card */}
        <motion.div
          className="relative z-10 w-full max-w-sm mx-5"
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Top border accent */}
          <div className="h-[2px] bg-gradient-to-r from-transparent via-vapor-500 to-transparent mb-0" />

          <div className="bg-smoke-900/95 border border-white/7 border-t-0 p-8 shadow-2xl shadow-black/60">

            {/* Age number — hero element */}
            <div className="text-center mb-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <span
                  className="font-display leading-none tracking-wide gradient-text-vapor"
                  style={{ fontSize: "clamp(80px, 20vw, 120px)" }}
                >
                  18+
                </span>
              </motion.div>
              <div className="h-[1px] w-12 bg-gradient-to-r from-vapor-400 to-neon-400 mx-auto mt-2" />
            </div>

            {/* Heading */}
            <h2 className="font-display text-3xl text-white text-center tracking-wider uppercase mb-3">
              Age Verification
            </h2>

            <p className="text-smoke-400 text-center text-sm leading-relaxed mb-2 font-sans">
              This website sells electronic nicotine delivery systems and vaping products for adults aged{" "}
              <span className="text-vapor-300 font-semibold">18 years or over</span>, as required under the
              Control of Tobacco Products and Electronic Delivery Systems Act 4 of 2022.
            </p>

            <p className="text-smoke-600 text-center text-xs leading-relaxed mb-6 font-sans">
              By entering you confirm you are 18 or older and legally permitted to purchase nicotine products in South Africa.
            </p>

            {/* Warning — SA Dept of Health required wording */}
            <div className="border border-amber-500/18 bg-amber-500/5 px-4 py-3 mb-7">
              <p className="text-amber-400/80 text-[11px] tracking-[0.12em] uppercase text-center font-sans">
                ⚠ This product contains nicotine. Nicotine is addictive. Not for sale to persons under 18.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-col gap-3">
              <motion.button
                onClick={verify}
                className="group relative w-full py-4 bg-vapor-600 text-white font-sans font-semibold text-sm tracking-wide overflow-hidden transition-all duration-300 shadow-xl shadow-vapor-500/20"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="absolute inset-0 bg-gradient-to-r from-vapor-500 to-neon-500 opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                <span className="relative">Yes, I am 18 or older — Enter</span>
              </motion.button>

              <motion.button
                onClick={deny}
                className="w-full py-3 border border-smoke-700 hover:border-smoke-500 text-smoke-500 hover:text-smoke-300 font-sans font-medium text-sm tracking-wide transition-all duration-300 bg-transparent"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
              >
                No, I am under 18
              </motion.button>
            </div>

            <p className="text-smoke-700 text-[10px] tracking-wide text-center mt-5 font-sans">
              We use cookies to remember your age verification · TPEDCA Act 4 of 2022 Compliant
            </p>
          </div>

          {/* Bottom border accent */}
          <div className="h-[1px] bg-gradient-to-r from-transparent via-neon-500/30 to-transparent" />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
