"use client";
import { motion } from "framer-motion";
import CRTScreen, { LogPanel } from "./CRTScreen";
import Keypad from "./Keypad";
import { MachineState } from "@/hooks/useVendingMachine";

interface SelectionUnitProps {
  crtMessage: string;
  machineState: MachineState;
  logs: string[];
  onKey: (key: string) => void;
  onVend: () => void;
  onReturn: () => void;
}

const CATEGORY_MAP = [
  { letter: "A", label: "INTERNSHIPS" },
  { letter: "B", label: "AEROSPACE" },
  { letter: "C", label: "ROBOTICS" },
  { letter: "D", label: "DIGITAL / AI" },
];

export default function SelectionUnit({
  crtMessage,
  machineState,
  logs,
  onKey,
  onVend,
  onReturn,
}: SelectionUnitProps) {
  return (
    <aside className="w-full md:w-64 bg-stone-300 border-t-8 md:border-t-0 md:border-l-8 border-red-900 md:rounded-l-2xl rounded-t-2xl shadow-[-10px_0_20px_rgba(0,0,0,0.2)] flex flex-col items-center space-y-3 relative py-4 px-4 overflow-y-auto shrink-0">
      {/* CRT Screen */}
      <CRTScreen message={crtMessage} machineState={machineState} logs={logs} />

      {/* Header */}
      <div className="flex flex-col items-center space-y-0.5">
        <span className="font-headline font-black text-xs text-stone-700 uppercase">
          Selection Interface
        </span>
        <span className="font-mono text-[8px] text-stone-500 uppercase tracking-widest">
          v2.0 Terminal
        </span>
      </div>

      {/* Category Roadmap */}
      <div className="w-full bg-stone-900/10 border-2 border-stone-400/30 rounded-lg p-2 flex flex-col gap-1">
        <div className="text-[9px] font-mono font-bold text-stone-600 border-b border-stone-400/20 pb-1 mb-1 uppercase tracking-tighter">
          Category Roadmap
        </div>
        {CATEGORY_MAP.map(({ letter, label }) => (
          <motion.div
            key={letter}
            className="flex justify-between items-center px-1 cursor-pointer hover:bg-primary/10 rounded-md transition-colors py-0.5"
            whileTap={{ scale: 0.97 }}
            onClick={() => onKey(letter)}
          >
            <span className="font-mono text-[10px] font-bold text-primary">{letter}</span>
            <span className="font-headline font-bold text-[9px] text-stone-700">{label}</span>
          </motion.div>
        ))}
      </div>

      {/* Keypad */}
      <Keypad
        onKey={onKey}
        onVend={onVend}
        onReturn={onReturn}
        machineState={machineState}
      />

      {/* Dispense Log */}
      <LogPanel logs={logs} />
    </aside>
  );
}
