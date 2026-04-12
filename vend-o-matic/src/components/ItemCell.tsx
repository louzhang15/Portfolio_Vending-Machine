"use client";
import { motion, AnimatePresence } from "framer-motion";
import { PortfolioItem } from "@/data/portfolioData";

interface ItemCellProps {
  item: PortfolioItem;
  isDispensing: boolean;
  isSelected: boolean;
  onClick: () => void;
}

export default function ItemCell({ item, isDispensing, isSelected, onClick }: ItemCellProps) {
  return (
    <motion.div
      className="relative flex flex-col items-center justify-end cursor-pointer group"
      onClick={onClick}
      whileHover={{ scale: 1.08 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
    >
      {/* Selection ring */}
      <AnimatePresence>
        {isSelected && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 rounded-xl border-2 border-yellow-400 shadow-[0_0_12px_rgba(250,204,21,0.6)] pointer-events-none z-10"
          />
        )}
      </AnimatePresence>

      {/* Item display (3D-ish card) */}
      <motion.div
        animate={
          isDispensing
            ? { y: [0, -8, 72], opacity: [1, 1, 0] }
            : { y: 0, opacity: 1 }
        }
        transition={
          isDispensing
            ? { duration: 0.8, ease: "easeIn" }
            : { type: "spring" }
        }
        className="relative w-20 h-20 md:w-24 md:h-24 flex flex-col items-center justify-center"
      >
        {/* Emoji icon with colored backdrop */}
        <div
          className="w-16 h-16 md:w-20 md:h-20 rounded-xl flex items-center justify-center text-3xl md:text-4xl shadow-lg relative overflow-hidden"
          style={{ backgroundColor: item.color + "22", border: `2px solid ${item.color}44` }}
        >
          {/* Shine */}
          <div className="absolute top-0 left-0 right-0 h-1/2 bg-white/10 rounded-t-xl" />
          <span className="relative z-10 select-none">{item.emoji}</span>
        </div>
      </motion.div>

      {/* Label */}
      <div
        className="w-full text-center font-headline font-bold text-[9px] md:text-[10px] tracking-widest text-on-surface-variant bg-white/70 backdrop-blur-sm py-1 rounded-b-md mt-1 px-1 leading-tight"
        style={{ maxWidth: "90px" }}
      >
        <div className="text-stone-800 truncate">{item.title}</div>
        <div
          className="font-mono text-[8px] truncate"
          style={{ color: item.color }}
        >
          {item.id}
        </div>
      </div>
    </motion.div>
  );
}
