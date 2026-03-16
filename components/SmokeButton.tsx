"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface SmokeButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  variant?: "primary" | "secondary";
}

export default function SmokeButton({
  children,
  onClick,
  className = "",
  type = "button",
  disabled = false,
}: SmokeButtonProps) {
  const [hovered, setHovered] = useState(false);

  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      onHoverStart={() => !disabled && setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onFocus={() => !disabled && setHovered(true)}
      onBlur={() => setHovered(false)}
      className={`relative overflow-hidden ${className}`}
      whileHover={disabled ? {} : { scale: 1.02 }}
      whileTap={disabled ? {} : { scale: 0.97 }}
    >
      {/* ── Base smoke fill: advances left → right ── */}
      <motion.span
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "rgba(255,255,255,0.13)",
          transformOrigin: "left center",
          filter: "blur(3px)",
        }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.72, ease }}
      />

      {/* ── Cloud puff 1: main billowing mass, enters from left ── */}
      <motion.span
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          width: "90%",
          height: "260%",
          top: "-80%",
          left: "-5%",
          borderRadius: "42% 58% 52% 48% / 40% 44% 56% 60%",
          background: "rgba(255,255,255,0.16)",
          filter: "blur(14px)",
        }}
        initial={{ x: "-115%" }}
        animate={{ x: hovered ? "0%" : "-115%" }}
        transition={{ duration: 0.82, ease }}
      />

      {/* ── Cloud puff 2: upper billow, slightly slower ── */}
      <motion.span
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          width: "75%",
          height: "200%",
          top: "-65%",
          left: "10%",
          borderRadius: "60% 40% 38% 62% / 55% 62% 38% 45%",
          background: "rgba(255,255,255,0.12)",
          filter: "blur(18px)",
        }}
        initial={{ x: "-120%" }}
        animate={{ x: hovered ? "0%" : "-120%" }}
        transition={{ duration: 1.0, delay: 0.06, ease }}
      />

      {/* ── Cloud puff 3: lower dense pocket ── */}
      <motion.span
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          width: "80%",
          height: "220%",
          top: "5%",
          left: "0%",
          borderRadius: "50% 50% 60% 40% / 38% 55% 45% 62%",
          background: "rgba(255,255,255,0.14)",
          filter: "blur(12px)",
        }}
        initial={{ x: "-115%" }}
        animate={{ x: hovered ? "0%" : "-115%" }}
        transition={{ duration: 0.9, delay: 0.04, ease }}
      />

      {/* ── Cloud puff 4: wispy trailing edge, drifts furthest right ── */}
      <motion.span
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          width: "60%",
          height: "160%",
          top: "-30%",
          left: "20%",
          borderRadius: "68% 32% 44% 56% / 30% 68% 32% 70%",
          background: "rgba(255,255,255,0.08)",
          filter: "blur(22px)",
        }}
        initial={{ x: "-140%" }}
        animate={{ x: hovered ? "20%" : "-140%" }}
        transition={{ duration: 1.1, delay: 0.1, ease }}
      />

      {/* ── Cloud puff 5: far-right faint wisp to fill edges ── */}
      <motion.span
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          width: "55%",
          height: "180%",
          top: "-40%",
          right: "0%",
          borderRadius: "44% 56% 62% 38% / 58% 42% 58% 42%",
          background: "rgba(255,255,255,0.07)",
          filter: "blur(20px)",
        }}
        initial={{ x: "-180%" }}
        animate={{ x: hovered ? "0%" : "-180%" }}
        transition={{ duration: 1.2, delay: 0.14, ease }}
      />

      {/* Content above smoke */}
      <span className="relative z-10 flex items-center gap-2.5">
        {children}
      </span>
    </motion.button>
  );
}
