"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect } from "react";
import { useCart } from "@/components/CartContext";

export default function SuccessPage() {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center" style={{ background: "linear-gradient(135deg, #e0ffe8, #f0f8ff, #fff0f6)" }}>
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 150 }} className="text-8xl mb-6">
        🎉
      </motion.div>
      <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-4xl font-black gradient-text mb-4">
        Order Placed!
      </motion.h1>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="text-gray-600 text-lg mb-8 max-w-md">
        Your custom bracelet is on its way! We'll handcraft it with love and ship it to you 💖
      </motion.p>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="flex gap-4 flex-col sm:flex-row">
        <Link href="/customize">
          <button className="shimmer-btn text-white font-black px-8 py-4 rounded-full text-lg shadow-xl">
            🌈 Make Another One
          </button>
        </Link>
        <Link href="/">
          <button className="bg-white font-bold text-gray-700 px-8 py-4 rounded-full text-lg shadow-md border border-pink-100 hover:border-pink-300 transition-colors">
            🏠 Go Home
          </button>
        </Link>
      </motion.div>
    </div>
  );
}
