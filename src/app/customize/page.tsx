"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/components/CartContext";
import BraceletPreview from "@/components/BraceletPreview";
import {
  BraceletConfig,
  BEAD_COLORS,
  STRING_COLORS,
  SIZES,
  calculatePrice,
  BRACELET_PRICE,
  BEAD_COUNT,
} from "@/lib/types";
import { ShoppingCart, Check, RotateCcw } from "lucide-react";

const DEFAULT_CONFIG: BraceletConfig = {
  beadColors: ["#FF4444", "#FFD700", "#48dbfb"],
  stringColor: "#F5E6D3",
  size: "M",
  text: "",
  customRequest: "",
};

export default function CustomizePage() {
  const { addToCart } = useCart();
  const [config, setConfig] = useState<BraceletConfig>(DEFAULT_CONFIG);
  const [added, setAdded] = useState(false);
  const [activeTab, setActiveTab] = useState<"beads" | "string" | "size" | "text" | "request">("beads");

  const price = calculatePrice(config);

  function toggleBeadColor(hex: string) {
    setConfig((prev) => {
      const has = prev.beadColors.includes(hex);
      if (has) {
        // Remove it (keep at least 1)
        const next = prev.beadColors.filter((c) => c !== hex);
        return { ...prev, beadColors: next.length ? next : prev.beadColors };
      } else {
        return { ...prev, beadColors: [...prev.beadColors, hex] };
      }
    });
  }

  function handleAddToCart() {
    addToCart(config);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  const tabs = [
    { key: "beads", label: "🎨 Beads" },
    { key: "string", label: "🧵 String" },
    { key: "size", label: "📏 Size" },
    { key: "text", label: "✏️ Text" },
    { key: "request", label: "📝 Notes" },
  ] as const;

  return (
    <div className="min-h-screen py-8 px-4" style={{ background: "linear-gradient(135deg, #fff0f6 0%, #f0f8ff 50%, #fffde7 100%)" }}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-black gradient-text mb-2">Build Your Bracelet</h1>
          <p className="text-gray-500">Pick your colors, size & add a personal touch ✨</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Preview Panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col items-center"
          >
            <div className="bg-white/80 backdrop-blur rounded-3xl shadow-xl p-8 w-full flex flex-col items-center gap-6">
              <BraceletPreview config={config} size={280} />

              {/* Price Display */}
              <div className="w-full bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-4 text-center">
                <div className="text-sm text-gray-500 mb-2 font-medium">Price</div>
                <div className="font-black text-3xl gradient-text">${price.toFixed(2)}</div>
              </div>

              {/* Add to Cart */}
              <motion.button
                onClick={handleAddToCart}
                whileTap={{ scale: 0.95 }}
                className="w-full py-4 rounded-2xl font-black text-lg text-white relative overflow-hidden"
                style={{
                  background: added
                    ? "linear-gradient(135deg, #2ecc71, #1abc9c)"
                    : "linear-gradient(135deg, #FF6B6B, #FF8E53, #FFC312, #ff9ff3)",
                }}
              >
                <AnimatePresence mode="wait">
                  {added ? (
                    <motion.span
                      key="added"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center justify-center gap-2"
                    >
                      <Check className="w-5 h-5" /> Added to Cart!
                    </motion.span>
                  ) : (
                    <motion.span
                      key="add"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center justify-center gap-2"
                    >
                      <ShoppingCart className="w-5 h-5" /> Add to Cart — ${price.toFixed(2)}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

              <button
                onClick={() => setConfig(DEFAULT_CONFIG)}
                className="text-sm text-gray-400 hover:text-gray-600 flex items-center gap-1 transition-colors"
              >
                <RotateCcw className="w-4 h-4" /> Reset to defaults
              </button>
            </div>
          </motion.div>

          {/* Options Panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/80 backdrop-blur rounded-3xl shadow-xl overflow-hidden"
          >
            {/* Tabs */}
            <div className="flex border-b border-gray-100">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex-1 py-4 text-sm font-bold transition-all ${
                    activeTab === tab.key
                      ? "text-pink-600 border-b-2 border-pink-500 bg-pink-50/50"
                      : "text-gray-400 hover:text-gray-600"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="p-6">
              <AnimatePresence mode="wait">
                {/* BEADS TAB */}
                {activeTab === "beads" && (
                  <motion.div
                    key="beads"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <p className="text-sm text-gray-500 mb-4">
                      Click colors to add/remove. Selected colors repeat across your {BEAD_COUNT} beads.
                    </p>
                    <div className="grid grid-cols-5 gap-3">
                      {BEAD_COLORS.map((color) => {
                        const selected = config.beadColors.includes(color.hex);
                        return (
                          <motion.button
                            key={color.hex}
                            onClick={() => toggleBeadColor(color.hex)}
                            whileTap={{ scale: 0.85 }}
                            className="flex flex-col items-center gap-1 group"
                            title={color.name}
                          >
                            <div
                              className={`w-10 h-10 rounded-full border-3 transition-all shadow-md ${
                                selected
                                  ? "border-gray-800 scale-110 shadow-lg"
                                  : "border-transparent hover:scale-110 hover:border-gray-300"
                              }`}
                              style={{ backgroundColor: color.hex }}
                            >
                              {selected && (
                                <div className="w-full h-full rounded-full flex items-center justify-center">
                                  <Check className="w-4 h-4 text-white drop-shadow-md" />
                                </div>
                              )}
                            </div>
                            <span className="text-[10px] text-gray-500 group-hover:text-gray-700 text-center leading-tight">
                              {color.name}
                            </span>
                          </motion.button>
                        );
                      })}
                    </div>
                    <div className="mt-4 p-3 bg-pink-50 rounded-xl">
                      <p className="text-xs text-pink-600 font-medium">
                        ✨ {config.beadColors.length} color{config.beadColors.length !== 1 ? "s" : ""} selected
                      </p>
                      <div className="flex gap-1 mt-2 flex-wrap">
                        {config.beadColors.map((hex, i) => (
                          <div
                            key={i}
                            className="w-5 h-5 rounded-full border border-white shadow-sm"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STRING TAB */}
                {activeTab === "string" && (
                  <motion.div
                    key="string"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <p className="text-sm text-gray-500 mb-4">
                      Choose the color of the string that holds your beads.
                    </p>
                    <div className="grid grid-cols-5 gap-3">
                      {STRING_COLORS.map((color) => {
                        const selected = config.stringColor === color.hex;
                        return (
                          <motion.button
                            key={color.hex}
                            onClick={() => setConfig((p) => ({ ...p, stringColor: color.hex }))}
                            whileTap={{ scale: 0.85 }}
                            className="flex flex-col items-center gap-1 group"
                            title={color.name}
                          >
                            <div
                              className={`w-10 h-10 rounded-full border-3 transition-all shadow-md ${
                                selected
                                  ? "border-gray-800 scale-110 shadow-lg"
                                  : "border-transparent hover:scale-110 hover:border-gray-300"
                              }`}
                              style={{ backgroundColor: color.hex, border: color.hex === "#F8F8F8" ? "2px solid #e5e7eb" : undefined }}
                            >
                              {selected && (
                                <div className="w-full h-full rounded-full flex items-center justify-center">
                                  <Check
                                    className="w-4 h-4 drop-shadow-md"
                                    style={{ color: color.hex === "#F8F8F8" || color.hex === "#F5E6D3" ? "#666" : "white" }}
                                  />
                                </div>
                              )}
                            </div>
                            <span className="text-[10px] text-gray-500 group-hover:text-gray-700 text-center leading-tight">
                              {color.name}
                            </span>
                          </motion.button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {/* SIZE TAB */}
                {activeTab === "size" && (
                  <motion.div
                    key="size"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <p className="text-sm text-gray-500 mb-6">
                      Measure around your wrist snugly, then add ½ inch for a comfortable fit.
                    </p>
                    <div className="space-y-3">
                      {SIZES.map((s) => (
                        <motion.button
                          key={s.label}
                          onClick={() => setConfig((p) => ({ ...p, size: s.label }))}
                          whileTap={{ scale: 0.97 }}
                          className={`w-full flex items-center justify-between p-4 rounded-2xl border-2 transition-all font-semibold ${
                            config.size === s.label
                              ? "border-pink-400 bg-pink-50 text-pink-700"
                              : "border-gray-200 hover:border-pink-200 text-gray-700"
                          }`}
                        >
                          <span className="text-lg">{s.label}</span>
                          <span className="text-sm font-normal text-gray-500">{s.inches}</span>
                          {config.size === s.label && (
                            <motion.div
                              layoutId="size-check"
                              className="w-6 h-6 bg-pink-500 rounded-full flex items-center justify-center"
                            >
                              <Check className="w-4 h-4 text-white" />
                            </motion.div>
                          )}
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* TEXT TAB */}
                {activeTab === "text" && (
                  <motion.div
                    key="text"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <p className="text-sm text-gray-500 mb-4">
                      Add a name, word, or short phrase to personalize your bracelet.
                    </p>
                    <div className="relative">
                      <input
                        type="text"
                        maxLength={12}
                        value={config.text}
                        onChange={(e) => setConfig((p) => ({ ...p, text: e.target.value }))}
                        placeholder="e.g. BESTIE, LOVE, MAYA..."
                        className="w-full px-4 py-4 text-xl font-bold tracking-widest rounded-2xl border-2 border-pink-200 focus:border-pink-400 outline-none text-center bg-gradient-to-r from-pink-50 to-purple-50 uppercase"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                        {config.text.length}/12
                      </span>
                    </div>
                    <div className="mt-4 text-center">
                      {config.text.trim() ? (
                        <div className="inline-block bg-green-50 text-green-600 text-sm font-semibold px-4 py-2 rounded-full">
                          ✅ "{config.text.toUpperCase()}" added
                        </div>
                      ) : (
                        <div className="inline-block bg-gray-50 text-gray-400 text-sm px-4 py-2 rounded-full">
                          Optional personalization
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}

                {/* REQUEST TAB */}
                {activeTab === "request" && (
                  <motion.div
                    key="request"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <p className="text-sm text-gray-500 mb-4">
                      Have special requests? Let us know! (e.g., different spacing, special colors combo, gifts, etc.)
                    </p>
                    <textarea
                      value={config.customRequest}
                      onChange={(e) => setConfig((p) => ({ ...p, customRequest: e.target.value }))}
                      placeholder="e.g. Make it extra colorful, this is a gift, special occasion..."
                      maxLength={200}
                      className="w-full px-4 py-3 text-sm rounded-2xl border-2 border-pink-200 focus:border-pink-400 outline-none bg-gradient-to-r from-pink-50 to-purple-50 resize-none h-28"
                    />
                    <div className="text-right text-xs text-gray-400 mt-2">
                      {config.customRequest.length}/200
                    </div>
                    <div className="mt-4">
                      {config.customRequest.trim() ? (
                        <div className="bg-blue-50 text-blue-600 text-sm font-semibold px-4 py-3 rounded-2xl">
                          ✍️ Your note: "{config.customRequest}"
                        </div>
                      ) : (
                        <div className="bg-gray-50 text-gray-400 text-sm px-4 py-3 rounded-2xl">
                          Optional — leave blank for standard bracelet
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
