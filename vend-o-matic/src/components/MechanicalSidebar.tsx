"use client";
import { motion } from "framer-motion";

export default function MechanicalSidebar() {
  return (
    <div className="hidden lg:flex flex-col items-center justify-center space-y-12 w-16 relative shrink-0">
      {/* Spinning Gear */}
      <div className="absolute -left-8 top-1/4 opacity-20">
        <motion.span
          className="material-symbols-outlined text-outline"
          style={{ fontSize: "80px" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        >
          settings
        </motion.span>
      </div>

      {/* Side Lever */}
      <div className="w-8 h-48 md:h-64 bg-stone-400 rounded-full border-4 border-stone-500 shadow-xl relative flex items-start justify-center pt-3">
        <motion.div
          className="w-10 h-10 bg-primary rounded-full border-4 border-red-900 shadow-lg cursor-pointer flex items-center justify-center"
          whileTap={{ y: 120 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
        >
          <span className="material-symbols-outlined text-white" style={{ fontSize: "16px" }}>
            drag_handle
          </span>
        </motion.div>
      </div>

      {/* Pressure Gauge */}
      <div className="w-14 h-14 bg-stone-200 rounded-full border-4 border-stone-400 shadow-inner flex items-center justify-center relative">
        <motion.div
          className="w-1 h-6 bg-red-600 origin-bottom rounded-full"
          animate={{ rotate: [-45, 45, -45] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "bottom center" }}
        />
        <div className="absolute inset-0 flex items-center justify-end pr-1.5 pb-0.5 opacity-30 text-[7px] font-mono text-stone-700">
          PSI
        </div>
      </div>

      {/* Small bolt decorations */}
      <div className="flex flex-col gap-3">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-3 h-3 rounded-full bg-stone-500 border border-stone-600 shadow-inner"
          />
        ))}
      </div>
    </div>
  );
}
