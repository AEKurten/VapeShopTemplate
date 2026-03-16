"use client";

import { motion } from "framer-motion";
import { Shield, Award, Users, Heart } from "lucide-react";
import SmokeParticles from "@/components/SmokeParticles";

const values = [
  {
    icon: Shield,
    title: "Safety First",
    description: "All products comply with the Control of Tobacco Products and Electronic Delivery Systems Act 4 of 2022. We never compromise on safety or regulatory standards.",
  },
  {
    icon: Award,
    title: "Premium Quality",
    description: "Every product is hand-selected by our expert team. If it doesn't meet our quality and compliance standards, it doesn't make the shelf.",
  },
  {
    icon: Users,
    title: "Community Driven",
    description: "Built by vapers, for vapers. We listen to our South African community and stock what our customers actually want and need.",
  },
  {
    icon: Heart,
    title: "Responsible Retail",
    description: "We are committed to responsible retailing. Strict 18+ age verification, harm reduction guidance, and TPEDCA compliance are non-negotiable.",
  },
];

const team = [
  {
    name: "Liam van der Berg",
    role: "Founder & CEO",
    bio: "Started vaping in 2016 to quit smoking. Built Tjoef Shop to help other South Africans make the switch with premium, compliant products.",
    emoji: "👨‍💼",
  },
  {
    name: "Priya Naidoo",
    role: "Head of Product",
    bio: "Former health promotion specialist. Reviews every product for quality, safety, and TPEDCA compliance before it goes live on the store.",
    emoji: "👩‍🔬",
  },
  {
    name: "Thabo Dlamini",
    role: "Community Manager",
    bio: "Passionate vaper and flavour expert. Helps customers across SA find their perfect device and e-liquid combination.",
    emoji: "🎯",
  },
];

const stats = [
  { value: "50,000+", label: "Happy Customers" },
  { value: "500+", label: "Products Stocked" },
  { value: "4.9★", label: "Average Rating" },
  { value: "Since 2019", label: "In Business" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-smoke-900 pt-24 pb-20">
      <SmokeParticles count={8} className="fixed opacity-20" />

      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-hero-gradient pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="badge-vapor mb-6 inline-flex">Our Story</span>

            <h1 className="font-display text-6xl sm:text-7xl text-white uppercase tracking-wide mb-6 leading-none">
              More Than Just a{" "}
              <span className="gradient-text-vapor">Vape Shop</span>
            </h1>

            <p className="text-smoke-300 text-xl leading-relaxed max-w-2xl mx-auto font-sans">
              Tjoef Shop was built on a simple idea: every adult South African smoker deserves access to high-quality vaping alternatives, expert guidance, and products they can trust.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-y border-smoke-800 bg-smoke-950">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-smoke-800">
            {stats.map(({ value, label }, i) => (
              <motion.div
                key={label}
                className="text-center py-10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-80px" }}
                transition={{ delay: i * 0.1 }}
              >
                <p className="font-display text-4xl text-vapor-400 mb-1 tracking-wide">{value}</p>
                <p className="text-smoke-500 text-xs font-sans tracking-[0.18em] uppercase">{label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <span className="badge-vapor mb-6 inline-flex">Our Mission</span>
            <h2 className="font-display text-5xl text-white uppercase tracking-wide mb-6 leading-none">
              Helping Adults Make the Switch
            </h2>
            <div className="space-y-4 text-smoke-300 leading-relaxed font-sans text-sm">
              <p>
                Research consistently shows that switching from combustible cigarettes to vaping significantly reduces exposure to harmful toxins. Our mission is to make that transition as smooth, affordable, and enjoyable as possible for South Africans.
              </p>
              <p>
                We believe that access to premium vaping products, combined with honest expert guidance, can genuinely change lives. Every person who makes the switch is a step in the right direction.
              </p>
              <p>
                That&apos;s why we invest in our team&apos;s knowledge, our product selection, and our commitment to full TPEDCA compliance — so you get the best possible experience from day one.
              </p>
            </div>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 gap-4"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {[
              { emoji: "🏆", label: "Award Winning", sublabel: "Best SA Vape Store 2024" },
              { emoji: "🔒", label: "Age Verified", sublabel: "Strict 18+ enforcement" },
              { emoji: "📦", label: "Fast Shipping", sublabel: "Nationwide delivery" },
              { emoji: "💬", label: "Expert Support", sublabel: "7 days a week" },
            ].map(({ emoji, label, sublabel }) => (
              <motion.div
                key={label}
                className="p-6 bg-smoke-800/50 border border-smoke-700 hover:border-vapor-500/30 transition-all duration-300 flex flex-col gap-2"
                whileHover={{ scale: 1.02, y: -2 }}
              >
                <span className="text-3xl">{emoji}</span>
                <p className="text-white font-sans font-semibold text-sm">{label}</p>
                <p className="text-smoke-500 text-xs font-sans">{sublabel}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-smoke-950 border-y border-smoke-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-80px" }}
          >
            <h2 className="font-display text-5xl text-white uppercase tracking-wide">
              What We Stand For
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-smoke-800">
            {values.map(({ icon: Icon, title, description }, i) => (
              <motion.div
                key={title}
                className="p-7 bg-smoke-950 hover:bg-smoke-900 transition-colors duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-80px" }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="w-10 h-10 border border-vapor-500/20 flex items-center justify-center mb-5 bg-vapor-500/5">
                  <Icon size={18} className="text-vapor-400" />
                </div>
                <h3 className="text-white font-sans font-semibold mb-2 text-sm">{title}</h3>
                <p className="text-smoke-500 text-xs font-sans leading-relaxed">{description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-80px" }}
        >
          <h2 className="font-display text-5xl text-white uppercase tracking-wide">
            Meet the <span className="gradient-text-vapor">Team</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {team.map(({ name, role, bio, emoji }, i) => (
            <motion.div
              key={name}
              className="text-center p-8 bg-smoke-800/40 border border-smoke-700 hover:border-vapor-500/20 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-80px" }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -4 }}
            >
              <div className="text-5xl mb-4">{emoji}</div>
              <h3 className="text-white font-sans font-bold mb-1 text-sm">{name}</h3>
              <p className="text-vapor-400 text-[10px] font-sans font-medium tracking-[0.2em] uppercase mb-3">{role}</p>
              <p className="text-smoke-400 text-xs font-sans leading-relaxed">{bio}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SA Legal compliance notice */}
      <section className="py-8 border-t border-smoke-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border border-amber-900/40 bg-amber-950/20 p-5">
            <p className="text-amber-500/75 text-xs text-center leading-relaxed font-sans">
              <strong className="text-amber-500/90">Health Warning (South Africa):</strong> All products sold by Tjoef Shop are for adults aged 18 and over, in compliance with the
              Control of Tobacco Products and Electronic Delivery Systems Act 4 of 2022. This product contains nicotine. Nicotine is addictive.
              Not recommended for non-smokers, pregnant women, or persons with cardiovascular conditions. Not for sale to persons under 18.
              Keep out of reach of children and youth.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
