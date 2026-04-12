"use client";
import { motion, AnimatePresence } from "framer-motion";
import { MachineState } from "@/hooks/useVendingMachine";

interface CRTScreenProps {
  message: string;
  machineState: MachineState;
  logs: string[];
}

const stateColors: Record<MachineState, string> = {
  idle: "#00ff41",
  input_row: "#00ff41",
  input_full: "#00e5ff",
  dispensing: "#ffff00",
  dispensed: "#ff9100",
  invalid: "#ff1744",
  collect: "#76ff03",
};

export default function CRTScreen({ message, machineState, logs }: CRTScreenProps) {
  const color = stateColors[machineState] ?? "#00ff41";

  return (
    <div className="w-full bg-stone-900 rounded border-4 border-stone-600 overflow-hidden relative shadow-inner flex-shrink-0"
      style={{ minHeight: "80px" }}
    >
      {/* Scanlines overlay */}
      <div className="crt-scanlines" />

      <div className="relative z-10 flex flex-col h-full p-2">
        {/* Status label */}
        <span className="text-[8px] font-mono text-green-500/60 uppercase tracking-widest mb-1">
          System Status
        </span>

        {/* Main message */}
        <AnimatePresence mode="wait">
          <motion.div
            key={message}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="font-mono font-bold tracking-tighter text-xs leading-snug"
            style={{ color, textShadow: `0 0 8px ${color}` }}
          >
            {message}
          </motion.div>
        </AnimatePresence>

        {/* Blinking cursor */}
        <motion.span
          className="font-mono text-xs mt-0.5"
          style={{ color }}
          animate={{ opacity: [1, 0, 1] }}
          transition={{ repeat: Infinity, duration: 1 }}
        >
          █
        </motion.span>
      </div>
    </div>
  );
}

export function LogPanel({ logs }: { logs: string[] }) {
  return (
    <div className="w-full bg-stone-950 rounded border-2 border-stone-700 overflow-hidden p-2 flex flex-col gap-0.5 max-h-28 overflow-y-auto">
      <span className="text-[8px] font-mono text-stone-500 uppercase tracking-widest mb-1">
        Dispense Log
      </span>
      <AnimatePresence>
        {logs.map((log, i) => (
          <motion.div
            key={log + i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-[9px] font-mono text-green-500/70 leading-snug truncate"
          >
            {log}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
