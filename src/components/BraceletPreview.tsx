"use client";

import { BraceletConfig, BEAD_COUNT } from "@/lib/types";
import { motion } from "framer-motion";

interface Props {
  config: BraceletConfig;
  size?: number; // SVG width/height in px
}

export default function BraceletPreview({ config, size = 280 }: Props) {
  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.33;
  const beadR = size * 0.055;

  const beads = Array.from({ length: BEAD_COUNT }, (_, i) => {
    const angle = (2 * Math.PI * i) / BEAD_COUNT - Math.PI / 2;
    return {
      x: cx + radius * Math.cos(angle),
      y: cy + radius * Math.sin(angle),
      color: config.beadColors[i % config.beadColors.length] ?? "#cccccc",
    };
  });

  // String is just a circle behind the beads
  const stringStroke = config.stringColor || "#F5E6D3";

  return (
    <div className="flex flex-col items-center gap-3">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="drop-shadow-xl"
      >
        {/* Shadow */}
        <ellipse
          cx={cx}
          cy={cy + radius + beadR + 8}
          rx={radius * 0.7}
          ry={8}
          fill="rgba(0,0,0,0.10)"
        />
        {/* String */}
        <circle
          cx={cx}
          cy={cy}
          r={radius}
          fill="none"
          stroke={stringStroke}
          strokeWidth={beadR * 0.6}
          strokeDasharray="4 2"
          opacity={0.7}
        />
        {/* Beads */}
        {beads.map((bead, i) => (
          <motion.g key={i}>
            {/* Bead shadow */}
            <circle
              cx={bead.x + 2}
              cy={bead.y + 2}
              r={beadR}
              fill="rgba(0,0,0,0.12)"
            />
            {/* Bead body */}
            <motion.circle
              cx={bead.x}
              cy={bead.y}
              r={beadR}
              fill={bead.color}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.03, type: "spring", stiffness: 200 }}
            />
            {/* Bead shine */}
            <circle
              cx={bead.x - beadR * 0.3}
              cy={bead.y - beadR * 0.3}
              r={beadR * 0.25}
              fill="rgba(255,255,255,0.55)"
            />
          </motion.g>
        ))}

        {/* Text on bracelet (if any) */}
        {config.text.trim() && (
          <>
            <circle
              cx={cx}
              cy={cy}
              r={radius * 0.48}
              fill="rgba(255,255,255,0.85)"
              stroke="#e5e7eb"
              strokeWidth={1}
            />
            <text
              x={cx}
              y={cy + 5}
              textAnchor="middle"
              fontSize={radius * 0.22}
              fontWeight="bold"
              fill="#374151"
              fontFamily="'Segoe UI', sans-serif"
            >
              {config.text.slice(0, 12)}
            </text>
          </>
        )}
      </svg>

      <div className="text-xs text-gray-500 font-medium">
        Size {config.size} • {config.beadColors.length} colors
        {config.text ? ` • "${config.text}"` : ""}
      </div>
    </div>
  );
}
