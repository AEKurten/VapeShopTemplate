"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from "lucide-react";
import SmokeParticles from "@/components/SmokeParticles";

const contactInfo = [
  {
    icon: Mail,
    title: "Email Us",
    value: "hello@vaporcloud.co.za",
    subtitle: "We reply within 24 hours",
  },
  {
    icon: Phone,
    title: "Call Us",
    value: "010 123 4567",
    subtitle: "Mon–Sat, 9am–6pm SAST",
  },
  {
    icon: MapPin,
    title: "Visit Us",
    value: "45 Sandton Drive, Sandton",
    subtitle: "Johannesburg, 2196",
  },
  {
    icon: Clock,
    title: "Opening Hours",
    value: "Mon–Fri: 9am – 7pm",
    subtitle: "Sat–Sun: 10am – 5pm SAST",
  },
];

const faqs = [
  {
    q: "What is the minimum age to purchase?",
    a: "You must be 18 or older to purchase any products from VaporCloud. This is a legal requirement under the Control of Tobacco Products and Electronic Delivery Systems Act 4 of 2022. We operate strict age verification both online and in-store.",
  },
  {
    q: "Are your products TPEDCA compliant?",
    a: "Absolutely. Every product we stock complies with the Control of Tobacco Products and Electronic Delivery Systems Act 4 of 2022 (TPEDCA). Nicotine content and health warnings are clearly disclosed on all products and listings.",
  },
  {
    q: "Do you deliver nationwide across South Africa?",
    a: "Yes! We deliver to all major South African cities including Johannesburg, Cape Town, Durban, Pretoria, Port Elizabeth, and more. Free delivery on orders over R500. Orders placed before 2pm on business days are dispatched same day.",
  },
  {
    q: "What is your returns policy?",
    a: "We accept returns on unopened, unused products within 30 days of purchase. For faulty items, please contact us within 7 days of receipt and we'll arrange a replacement or refund.",
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="min-h-screen bg-smoke-900 pt-24 pb-20">
      <SmokeParticles count={6} className="fixed opacity-20" />

      {/* Header */}
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0 bg-hero-gradient pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="badge-vapor mb-6 inline-flex">Get in Touch</span>
            <h1 className="font-display text-6xl sm:text-7xl text-white uppercase tracking-wide mb-4 leading-none">
              We&apos;re Here to{" "}
              <span className="gradient-text-vapor">Help</span>
            </h1>
            <p className="text-smoke-400 text-lg font-sans">
              Questions about products, orders, or compliance? Our SA-based team will get back to you fast.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Contact info grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {contactInfo.map(({ icon: Icon, title, value, subtitle }, i) => (
            <motion.div
              key={title}
              className="p-6 bg-smoke-800/50 border border-smoke-700 hover:border-vapor-500/25 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -3 }}
            >
              <div className="w-9 h-9 border border-vapor-500/20 flex items-center justify-center mb-4 bg-vapor-500/5">
                <Icon size={16} className="text-vapor-400" />
              </div>
              <p className="text-smoke-500 text-[10px] uppercase tracking-[0.2em] font-sans mb-1">{title}</p>
              <p className="text-white font-sans font-semibold text-sm mb-0.5">{value}</p>
              <p className="text-smoke-500 text-xs font-sans">{subtitle}</p>
            </motion.div>
          ))}
        </div>

        {/* Form + FAQ */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-3xl text-white uppercase tracking-wide mb-8">
              Send a Message
            </h2>

            {submitted ? (
              <motion.div
                className="flex flex-col items-center justify-center h-80 text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <CheckCircle size={48} className="text-neon-400 mb-4" />
                <h3 className="font-display text-3xl text-white uppercase tracking-wide mb-2">Message Sent!</h3>
                <p className="text-smoke-400 text-sm font-sans">
                  Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: "", email: "", subject: "", message: "" });
                  }}
                  className="mt-6 px-6 py-2.5 border border-smoke-700 hover:border-vapor-500/40 text-smoke-400 hover:text-white text-xs font-sans tracking-[0.18em] uppercase transition-all duration-300"
                >
                  Send Another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-smoke-500 text-[10px] uppercase tracking-[0.2em] mb-2 font-sans">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your name"
                      className="w-full px-4 py-3 bg-smoke-800/50 border border-smoke-700 focus:border-vapor-500/50 text-white placeholder-smoke-600 text-sm font-sans outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-smoke-500 text-[10px] uppercase tracking-[0.2em] mb-2 font-sans">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 bg-smoke-800/50 border border-smoke-700 focus:border-vapor-500/50 text-white placeholder-smoke-600 text-sm font-sans outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-smoke-500 text-[10px] uppercase tracking-[0.2em] mb-2 font-sans">Subject</label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-smoke-800/50 border border-smoke-700 focus:border-vapor-500/50 text-smoke-300 text-sm font-sans outline-none transition-colors cursor-pointer"
                  >
                    <option value="" className="bg-smoke-800">Select a subject...</option>
                    <option value="order" className="bg-smoke-800">Order Enquiry</option>
                    <option value="product" className="bg-smoke-800">Product Question</option>
                    <option value="returns" className="bg-smoke-800">Returns & Refunds</option>
                    <option value="compliance" className="bg-smoke-800">TPEDCA / Compliance</option>
                    <option value="wholesale" className="bg-smoke-800">Wholesale Enquiry</option>
                    <option value="other" className="bg-smoke-800">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-smoke-500 text-[10px] uppercase tracking-[0.2em] mb-2 font-sans">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    placeholder="Tell us how we can help..."
                    className="w-full px-4 py-3 bg-smoke-800/50 border border-smoke-700 focus:border-vapor-500/50 text-white placeholder-smoke-600 text-sm font-sans outline-none transition-colors resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={loading}
                  className="group relative w-full flex items-center justify-center gap-2 py-4 px-6 bg-vapor-600 disabled:opacity-50 text-white font-sans font-semibold text-sm tracking-[0.18em] uppercase shadow-lg shadow-vapor-500/20 transition-all duration-300 overflow-hidden"
                  whileHover={{ scale: loading ? 1 : 1.01 }}
                  whileTap={{ scale: loading ? 1 : 0.98 }}
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-vapor-500 to-neon-500 opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                  <span className="relative flex items-center gap-2">
                    {loading ? (
                      <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <><Send size={15} /> Send Message</>
                    )}
                  </span>
                </motion.button>

                <p className="text-smoke-600 text-[10px] text-center font-sans tracking-wide">
                  You must be 18+ to purchase products. We do not market to minors. TPEDCA compliant.
                </p>
              </form>
            )}
          </motion.div>

          {/* FAQs */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h2 className="font-display text-3xl text-white uppercase tracking-wide mb-8">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {faqs.map(({ q, a }, i) => (
                <motion.div
                  key={i}
                  className="p-5 bg-smoke-800/40 border border-smoke-700 hover:border-vapor-500/20 transition-all duration-300"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                >
                  <h3 className="text-white font-sans font-semibold text-sm mb-2">{q}</h3>
                  <p className="text-smoke-400 text-xs font-sans leading-relaxed">{a}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
