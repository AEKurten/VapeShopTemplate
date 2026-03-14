"use client";

import { useState } from "react";
import { notFound, useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ShoppingCart,
  Star,
  Shield,
  Truck,
  BadgeCheck,
  AlertTriangle,
} from "lucide-react";
import { getProductById, products } from "@/lib/products";
import { useCartStore } from "@/store/useCartStore";
import { formatPrice } from "@/lib/utils";
import ProductCard from "@/components/ProductCard";

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const product = getProductById(id);

  const [selectedFlavor, setSelectedFlavor] = useState(product?.flavors?.[0] || "");
  const [selectedStrength, setSelectedStrength] = useState(
    product?.nicotineStrengths?.[0] || ""
  );
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const { addItem, openCart } = useCartStore();

  if (!product) return notFound();

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product, selectedFlavor || undefined, selectedStrength || undefined);
    }
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      openCart();
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-smoke-900 pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <motion.div
          className="flex items-center gap-2 mb-8 text-sm"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Link href="/products" className="flex items-center gap-1.5 text-smoke-400 hover:text-vapor-400 transition-colors">
            <ArrowLeft size={14} />
            Back to Shop
          </Link>
          <span className="text-smoke-700">/</span>
          <span className="text-smoke-500">{product.name}</span>
        </motion.div>

        {/* Product layout */}
        <div className="grid lg:grid-cols-2 gap-12 mb-24">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden bg-smoke-800/40 border border-smoke-700">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-smoke-900/60 to-transparent" />

              {/* Badges */}
              <div className="absolute top-4 left-4 flex gap-2">
                {product.isNew && (
                  <span className="px-3 py-1 bg-neon-500 text-smoke-900 text-xs font-bold rounded-full">
                    NEW
                  </span>
                )}
                {product.originalPrice && (
                  <span className="px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full">
                    SALE
                  </span>
                )}
              </div>
            </div>

            {/* Purple glow under image */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-vapor-500/20 blur-xl rounded-full" />
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-vapor-400 text-sm font-medium tracking-widest uppercase mb-2">
              {product.brand}
            </p>
            <h1 className="font-display text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={15}
                    className={
                      i < Math.floor(product.rating)
                        ? "text-amber-400 fill-amber-400"
                        : "text-smoke-600"
                    }
                  />
                ))}
              </div>
              <span className="text-smoke-400 text-sm">
                {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-4xl font-bold text-vapor-400">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-smoke-500 text-xl line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>

            <p className="text-smoke-300 leading-relaxed mb-6 text-sm">
              {product.description}
            </p>

            {/* Flavor selector */}
            {product.flavors && product.flavors.length > 0 && (
              <div className="mb-5">
                <label className="text-smoke-300 text-xs font-semibold tracking-widest uppercase block mb-3">
                  Flavour: <span className="text-vapor-400">{selectedFlavor}</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.flavors.map((flavor) => (
                    <button
                      key={flavor}
                      onClick={() => setSelectedFlavor(flavor)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all duration-200 ${
                        selectedFlavor === flavor
                          ? "bg-vapor-600/30 border-vapor-500 text-vapor-300"
                          : "bg-smoke-800/60 border-smoke-700 text-smoke-400 hover:border-vapor-500/40 hover:text-smoke-200"
                      }`}
                    >
                      {flavor}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Strength selector */}
            {product.nicotineStrengths && product.nicotineStrengths.length > 0 && (
              <div className="mb-6">
                <label className="text-smoke-300 text-xs font-semibold tracking-widest uppercase block mb-3">
                  Nicotine Strength: <span className="text-vapor-400">{selectedStrength}</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.nicotineStrengths.map((strength) => (
                    <button
                      key={strength}
                      onClick={() => setSelectedStrength(strength)}
                      className={`px-4 py-1.5 rounded-lg text-xs font-medium border transition-all duration-200 ${
                        selectedStrength === strength
                          ? "bg-vapor-600/30 border-vapor-500 text-vapor-300"
                          : "bg-smoke-800/60 border-smoke-700 text-smoke-400 hover:border-vapor-500/40 hover:text-smoke-200"
                      }`}
                    >
                      {strength}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity & Add to cart */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-0 bg-smoke-800/60 border border-smoke-700 rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-3 text-smoke-300 hover:text-white hover:bg-smoke-700 transition-colors text-lg font-medium"
                >
                  −
                </button>
                <span className="px-5 py-3 text-white font-semibold text-sm border-x border-smoke-700 min-w-[3rem] text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-3 text-smoke-300 hover:text-white hover:bg-smoke-700 transition-colors text-lg font-medium"
                >
                  +
                </button>
              </div>

              {product.inStock ? (
                <motion.button
                  onClick={handleAddToCart}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-bold text-sm transition-all duration-300 ${
                    added
                      ? "bg-neon-500/20 border border-neon-500/30 text-neon-400"
                      : "bg-gradient-to-r from-vapor-600 to-vapor-500 hover:from-vapor-500 hover:to-neon-500 text-white shadow-lg shadow-vapor-500/20"
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                >
                  {added ? (
                    <>
                      <BadgeCheck size={17} /> Added to Cart!
                    </>
                  ) : (
                    <>
                      <ShoppingCart size={17} /> Add to Cart
                    </>
                  )}
                </motion.button>
              ) : (
                <button
                  disabled
                  className="flex-1 py-3 px-6 rounded-xl font-bold text-sm bg-smoke-700 text-smoke-500 cursor-not-allowed"
                >
                  Out of Stock
                </button>
              )}
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {[
                { icon: Truck, text: "Free delivery over £30" },
                { icon: Shield, text: "TPD Compliant" },
                { icon: BadgeCheck, text: "Authenticated products" },
              ].map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-smoke-800/40 border border-smoke-700 text-center"
                >
                  <Icon size={16} className="text-vapor-400" />
                  <span className="text-smoke-400 text-[10px] leading-tight">{text}</span>
                </div>
              ))}
            </div>

            {/* Nicotine warning */}
            {product.ageRestricted && (
              <div className="flex items-start gap-3 p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl">
                <AlertTriangle size={16} className="text-amber-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-amber-400 text-xs font-semibold">18+ Age Restricted Product</p>
                  <p className="text-amber-400/70 text-xs mt-1">
                    This product contains nicotine which is a highly addictive substance. Not for sale to persons under 18.
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Related products */}
        {relatedProducts.length > 0 && (
          <section>
            <h2 className="font-display text-2xl font-bold text-white mb-8">
              You May Also{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vapor-400 to-neon-400">
                Like
              </span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
