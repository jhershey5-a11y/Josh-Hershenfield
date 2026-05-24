"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import BraceletPreview from "@/components/BraceletPreview";

const DEMO_BRACELETS = [
  { beadColors: ["#FF4444", "#FF8C00", "#FFD700"], stringColor: "#F5E6D3", size: "M" as const, text: "BESTIE", customRequest: "" },
  { beadColors: ["#48dbfb", "#9B59B6", "#FF69B4", "#F8F8F8"], stringColor: "#D7B4F3", size: "S" as const, text: "", customRequest: "" },
  { beadColors: ["#2ECC71", "#FFD700", "#FF4444", "#3498DB"], stringColor: "#2C2C2C", size: "L" as const, text: "LOVE", customRequest: "" },
  { beadColors: ["#FF6B6B", "#FFAA80", "#FFD700", "#FF69B4"], stringColor: "#DAA520", size: "M" as const, text: "", customRequest: "" },
];

const FEATURES = [
  { icon: "🎨", title: "Pick Your Beads", desc: "20+ vibrant colors to mix and match" },
  { icon: "🧵", title: "Choose Your String", desc: "Match or contrast with 10 string colors" },
  { icon: "📏", title: "Perfect Fit", desc: "5 sizes from XS to XL" },
  { icon: "✏️", title: "Add Your Name", desc: "Engrave text up to 12 characters" },
];

export default function HomePage() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section
        className="relative min-h-[90vh] flex flex-col items-center justify-center px-4 py-20 text-center overflow-hidden"
        style={{ background: "linear-gradient(135deg, #ffe0f0 0%, #e8f4ff 40%, #fff9e0 100%)" }}
      >
        {/* Floating decorations */}
        {["🌈", "⭐", "💎", "🌸", "✨", "💖", "🦋", "🌟"].map((emoji, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl select-none pointer-events-none"
            style={{
              top: `${10 + (i * 11) % 80}%`,
              left: `${5 + (i * 13) % 90}%`,
            }}
            animate={{
              y: [0, -15, 0],
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.4,
            }}
          >
            {emoji}
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 max-w-3xl"
        >
          <div className="text-6xl mb-4 float-emoji inline-block">🌈</div>
          <h1 className="text-6xl md:text-7xl font-black mb-4 leading-tight">
            <span className="gradient-text">Bracelet Bros</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-xl mx-auto leading-relaxed">
            Design your perfect custom bracelet. Pick every bead, every color,
            your size, and even add your name. 100% handmade with love 💖
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/customize">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="shimmer-btn text-white font-black text-lg px-10 py-4 rounded-full shadow-xl"
              >
                ✨ Build Yours Now
              </motion.button>
            </Link>
            <a href="#gallery">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="bg-white font-bold text-gray-700 text-lg px-10 py-4 rounded-full shadow-md border border-pink-100 hover:border-pink-300 transition-colors"
              >
                See Examples 👀
              </motion.button>
            </a>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-3xl font-black text-center mb-12 gradient-text"
          >
            Everything. Custom. Yours.
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 rounded-2xl bg-gradient-to-b from-pink-50 to-purple-50 hover:shadow-md transition-shadow"
              >
                <div className="text-4xl mb-3">{f.icon}</div>
                <div className="font-bold text-gray-800 mb-1">{f.title}</div>
                <div className="text-sm text-gray-500">{f.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section
        id="gallery"
        className="py-16 px-4"
        style={{ background: "linear-gradient(135deg, #fff0f6, #f0f8ff, #fffde7)" }}
      >
        <div className="max-w-5xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-3xl font-black text-center mb-2 gradient-text"
          >
            Look What You Can Make
          </motion.h2>
          <p className="text-center text-gray-500 mb-12">Every bracelet is one-of-a-kind ✨</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {DEMO_BRACELETS.map((config, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-3xl shadow-lg p-4 cursor-pointer"
              >
                <BraceletPreview config={config} size={160} />
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/customize">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="shimmer-btn text-white font-black text-lg px-12 py-4 rounded-full shadow-xl"
              >
                🎨 Make Your Own
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing callout */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50 rounded-3xl p-10 shadow-inner"
          >
            <div className="text-5xl mb-4">💰</div>
            <h2 className="text-3xl font-black mb-3 gradient-text">Starting at $8</h2>
            <p className="text-gray-600 mb-6 text-lg">
              All custom bracelets — unlimited colors, sizes, and personalization included!
            </p>
            <Link href="/customize">
              <button className="shimmer-btn text-white font-black text-lg px-10 py-4 rounded-full shadow-xl">
                Start Customizing 🌈
              </button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
