"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface LoadingScreenProps {
  onComplete?: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setVisible(false);
            setTimeout(() => onComplete?.(), 700);
          }, 300);
          return 100;
        }
        return Math.min(prev + Math.random() * 7 + 2, 100);
      });
    }, 75);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-smoke-950 overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Grain overlay */}
          <div className="absolute inset-0 scan-overlay pointer-events-none opacity-80" />

          {/* Ambient glow */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 65%)",
            }}
            animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Smoke rings rising */}
          <div className="absolute bottom-[46%] left-1/2 -translate-x-1/2">
            {[0, 1, 2, 3].map((i) => (
              <motion.div
                key={i}
                className="absolute left-1/2 -translate-x-1/2"
                style={{
                  width: 50 + i * 30,
                  height: 50 + i * 30,
                  marginLeft: -(25 + i * 15),
                  marginTop: -(25 + i * 15),
                  borderRadius: "50%",
                  border: `1px solid rgba(139,92,246,${0.15 - i * 0.02})`,
                }}
                initial={{ opacity: 0, scale: 0.4, y: 0 }}
                animate={{
                  opacity: [0, 0.5, 0.2, 0],
                  scale: [0.4, 1, 1.8, 2.5],
                  y: [0, -40, -90, -150],
                }}
                transition={{
                  duration: 3.5,
                  delay: i * 0.7,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
              />
            ))}
          </div>

          {/* Center content */}
          <motion.div
            className="relative z-10 flex flex-col items-center gap-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Logo mark */}
            <motion.div
              className="relative"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-vapor-600 to-neon-600 flex items-center justify-center shadow-2xl shadow-vapor-500/40">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <rect x="2" y="12" width="18" height="10" rx="5" fill="white" opacity="0.95"/>
                  <rect x="20" y="14" width="8" height="6" rx="3" fill="white" opacity="0.6"/>
                  <path d="M11 12 Q13 4 15 2 Q17 4 11 12" fill="white" opacity="0.5"/>
                  <path d="M9 12 Q12 6 14 4" stroke="white" strokeWidth="0.8" opacity="0.3" strokeLinecap="round"/>
                  <path d="M13 12 Q14 7 16 5" stroke="white" strokeWidth="0.6" opacity="0.25" strokeLinecap="round"/>
                </svg>
              </div>
              {/* Glow behind icon */}
              <div className="absolute inset-0 bg-vapor-500/50 blur-2xl -z-10 scale-150" />
            </motion.div>

            {/* Brand name */}
            <div className="text-center">
              <h1 className="font-display text-4xl tracking-[0.12em] text-white uppercase leading-none">
                Tjoef<span className="text-vapor-400"> Shop</span>
              </h1>
              <p className="text-smoke-500 text-[10px] tracking-[0.35em] uppercase font-sans mt-3">
                Premium Vape Store
              </p>
            </div>

            {/* Progress section */}
            <div className="flex flex-col items-center gap-3 w-56">
              {/* Bar */}
              <div className="w-full h-[1px] bg-smoke-700 relative overflow-hidden">
                <motion.div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-vapor-500 via-neon-400 to-vapor-500"
                  style={{ width: `${Math.min(progress, 100)}%` }}
                  transition={{ ease: "easeOut", duration: 0.15 }}
                />
                {/* Shimmer */}
                <motion.div
                  className="absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  animate={{ x: [-64, 224] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>

              <div className="flex items-center justify-between w-full">
                <span className="text-smoke-600 text-[9px] tracking-[0.3em] uppercase font-sans">
                  Loading
                </span>
                <span className="text-smoke-500 text-[10px] font-mono">
                  {Math.round(Math.min(progress, 100))}%
                </span>
              </div>
            </div>
          </motion.div>

          {/* Corner accents */}
          <div className="absolute top-8 left-8 w-8 h-8 border-l border-t border-vapor-500/20" />
          <div className="absolute top-8 right-8 w-8 h-8 border-r border-t border-vapor-500/20" />
          <div className="absolute bottom-8 left-8 w-8 h-8 border-l border-b border-vapor-500/20" />
          <div className="absolute bottom-8 right-8 w-8 h-8 border-r border-b border-vapor-500/20" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
