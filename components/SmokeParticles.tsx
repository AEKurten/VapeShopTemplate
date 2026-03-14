"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  vx: number;
  vy: number;
  growth: number;
  fadeRate: number;
}

interface SmokeParticlesProps {
  count?: number;
  className?: string;
}

export default function SmokeParticles({ count = 12, className = "" }: SmokeParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const createParticle = (): Particle => ({
      x: Math.random() * canvas.width,
      y: canvas.height + 20,
      radius: Math.random() * 30 + 10,
      alpha: Math.random() * 0.08 + 0.02,
      vx: (Math.random() - 0.5) * 0.5,
      vy: -(Math.random() * 0.8 + 0.3),
      growth: Math.random() * 0.3 + 0.1,
      fadeRate: Math.random() * 0.003 + 0.001,
    });

    particlesRef.current = Array.from({ length: count }, createParticle).map((p) => ({
      ...p,
      y: Math.random() * canvas.height,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((p, i) => {
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
        gradient.addColorStop(0, `rgba(147, 51, 234, ${p.alpha})`);
        gradient.addColorStop(0.5, `rgba(100, 30, 180, ${p.alpha * 0.5})`);
        gradient.addColorStop(1, `rgba(6, 182, 212, 0)`);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;
        p.radius += p.growth;
        p.alpha -= p.fadeRate;

        if (p.alpha <= 0 || p.y < -p.radius) {
          particlesRef.current[i] = createParticle();
        }
      });

      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
    />
  );
}
