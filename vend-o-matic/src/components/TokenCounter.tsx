"use client";
import { motion } from "framer-motion";

interface TokenCounterProps {
  count: number;
}

export default function TokenCounter({ count }: TokenCounterProps) {
  const digits = String(count).padStart(4, "0").split("");

  return (
    <div className="flex items-center bg-stone-900 p-1 px-3 rounded-md border-2 border-red-900 shadow-inner">
      <span
        className="material-symbols-outlined text-green-500 mr-2"
        style={{ fontSize: "16px", fontVariationSettings: "'FILL' 1" }}
      >
        generating_tokens
      </span>
      <div className="flex gap-0.5">
        {digits.map((d, i) => (
          <motion.div
            key={i}
            className="digit-roll w-5 h-7 flex items-center justify-center text-green-500 font-mono text-xl font-bold border-x border-stone-800"
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
          >
            {d}
          </motion.div>
        ))}
      </div>
      <span className="font-mono text-green-500 ml-1 font-bold text-sm">T</span>
    </div>
  );
}
