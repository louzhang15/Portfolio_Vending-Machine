"use client";
import { motion } from "framer-motion";

interface BottomActionBarProps {
  onCollect: () => void;
  onReturn: () => void;
  onDiagnostics: () => void;
  collectGlowing: boolean;
  canCollect: boolean;
}

export default function BottomActionBar({
  onCollect,
  onReturn,
  onDiagnostics,
  collectGlowing,
  canCollect,
}: BottomActionBarProps) {
  return (
    <div className="fixed bottom-20 left-1/2 -translate-x-1/2 flex gap-3 z-40 px-4">
      {/* COLLECT */}
      <motion.button
        id="collect-button"
        onClick={onCollect}
        whileTap={{ scale: 0.95 }}
        className={[
          "px-5 md:px-8 py-2.5 md:py-3 backdrop-blur-md border-2 rounded-full font-headline font-bold text-xs md:text-sm shadow-xl hover:bg-white/30 transition-all flex items-center gap-1.5",
          canCollect
            ? "bg-orange-500/80 border-orange-300 text-white"
            : "bg-white/20 border-white/30 text-white",
          collectGlowing ? "collect-glow" : "",
        ].join(" ")}
      >
        <span className="material-symbols-outlined text-sm">download</span>
        COLLECT
      </motion.button>

      {/* RETURN */}
      <motion.button
        id="return-button"
        onClick={onReturn}
        whileTap={{ scale: 0.95 }}
        className="px-5 md:px-8 py-2.5 md:py-3 bg-white/20 backdrop-blur-md border-2 border-white/30 rounded-full font-headline font-bold text-xs md:text-sm text-white shadow-xl hover:bg-white/30 transition-all flex items-center gap-1.5"
      >
        <span className="material-symbols-outlined text-sm">keyboard_return</span>
        RETURN
      </motion.button>

      {/* DIAGNOSTICS */}
      <motion.button
        id="diagnostics-button"
        onClick={onDiagnostics}
        whileTap={{ scale: 0.95 }}
        className="px-5 md:px-8 py-2.5 md:py-3 bg-white/20 backdrop-blur-md border-2 border-white/30 rounded-full font-headline font-bold text-xs md:text-sm text-white shadow-xl hover:bg-white/30 transition-all flex items-center gap-1.5"
      >
        <span className="material-symbols-outlined text-sm">build</span>
        <span className="hidden sm:inline">DIAGNOSTICS</span>
      </motion.button>
    </div>
  );
}
