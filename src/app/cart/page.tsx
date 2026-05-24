"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useCart } from "@/components/CartContext";
import BraceletPreview from "@/components/BraceletPreview";
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from "lucide-react";
import { useState } from "react";

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();
  const [loading, setLoading] = useState(false);

  async function handleCheckout() {
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert(data.error || "Stripe not configured yet. Add your keys to .env.local!");
      }
    } catch {
      alert("Stripe is not configured yet. Add your keys to .env.local to enable checkout!");
    } finally {
      setLoading(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-4" style={{ background: "linear-gradient(135deg, #fff0f6, #f0f8ff)" }}>
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }} className="text-8xl">🛒</motion.div>
        <h2 className="text-2xl font-black text-gray-700">Your cart is empty!</h2>
        <p className="text-gray-500">Time to build something beautiful ✨</p>
        <Link href="/customize">
          <button className="shimmer-btn text-white font-black px-8 py-4 rounded-full text-lg shadow-xl">
            🎨 Start Customizing
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-10 px-4" style={{ background: "linear-gradient(135deg, #fff0f6, #f0f8ff, #fffde7)" }}>
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-4 mb-8">
          <Link href="/customize" className="text-gray-400 hover:text-gray-600 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-3xl font-black gradient-text">Your Cart 🛒</h1>
          <span className="bg-pink-100 text-pink-600 text-sm font-bold px-3 py-1 rounded-full">
            {items.reduce((s, i) => s + i.quantity, 0)} item{items.reduce((s, i) => s + i.quantity, 0) !== 1 ? "s" : ""}
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {items.map((item) => (
                <motion.div key={item.id} layout initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="bg-white rounded-3xl shadow-md p-5 flex gap-4">
                  <div className="flex-shrink-0">
                    <BraceletPreview config={item.config} size={100} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-gray-800 mb-1">
                      Custom Bracelet
                      {item.config.text && <span className="ml-2 text-pink-500">"{item.config.text}"</span>}
                    </div>
                    <div className="text-sm text-gray-500 space-y-0.5">
                      <div>Size: <span className="font-medium text-gray-700">{item.config.size}</span></div>
                      <div>Beads: <span className="font-medium text-gray-700">{item.config.beadColors.length} colors</span></div>
                      {item.config.customRequest && (
                        <div>Request: <span className="font-medium text-gray-700">{item.config.customRequest}</span></div>
                      )}
                    </div>
                    <div className="flex gap-1 mt-2">
                      {item.config.beadColors.map((c, i) => (
                        <div key={i} className="w-4 h-4 rounded-full border border-white shadow-sm" style={{ backgroundColor: c }} />
                      ))}
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-2 bg-gray-50 rounded-xl p-1">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} disabled={item.quantity <= 1} className="w-7 h-7 rounded-lg bg-white shadow flex items-center justify-center hover:bg-pink-50 disabled:opacity-30 transition-colors">
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center font-bold text-sm">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-7 h-7 rounded-lg bg-white shadow flex items-center justify-center hover:bg-pink-50 transition-colors">
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <div className="font-black text-lg gradient-text">${(item.price * item.quantity).toFixed(2)}</div>
                      <button onClick={() => removeFromCart(item.id)} className="text-gray-300 hover:text-red-400 transition-colors">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            <Link href="/customize">
              <button className="w-full py-3 border-2 border-dashed border-pink-200 rounded-2xl text-pink-400 font-semibold hover:border-pink-400 hover:text-pink-600 transition-colors">
                + Add Another Bracelet
              </button>
            </Link>
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-3xl shadow-md p-6 h-fit sticky top-24">
            <h3 className="font-black text-lg mb-4">Order Summary</h3>
            <div className="space-y-2 mb-4">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm text-gray-600">
                  <span>Custom Bracelet {item.quantity > 1 ? `×${item.quantity}` : ""}</span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-100 pt-4 mb-6">
              <div className="flex justify-between font-black text-xl">
                <span>Total</span>
                <span className="gradient-text">${totalPrice.toFixed(2)}</span>
              </div>
              <p className="text-xs text-gray-400 mt-1">+ shipping calculated at checkout</p>
            </div>
            <motion.button onClick={handleCheckout} disabled={loading} whileTap={{ scale: 0.97 }} className="w-full py-4 rounded-2xl font-black text-lg text-white shimmer-btn disabled:opacity-60 flex items-center justify-center gap-2 shadow-lg">
              {loading ? <span className="animate-spin">⏳</span> : (<><ShoppingBag className="w-5 h-5" /> Checkout</>)}
            </motion.button>
            <button onClick={() => { if (confirm("Clear cart?")) clearCart(); }} className="w-full mt-3 py-2 text-sm text-gray-400 hover:text-red-400 transition-colors">
              Clear cart
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
