"use client";
import { motion } from "framer-motion";
import { MachineState } from "@/hooks/useVendingMachine";

interface KeypadProps {
  onKey: (key: string) => void;
  onVend: () => void;
  onReturn: () => void;
  machineState: MachineState;
}

type KeyDef = {
  label: string;
  key: string;
  variant?: "normal" | "confirm" | "cancel";
  icon?: string;
};

const KEYS: KeyDef[] = [
  { label: "1", key: "1" },
  { label: "2", key: "2" },
  { label: "3", key: "3" },
  { label: "4", key: "4" },
  { label: "5", key: "5" },
  { label: "6", key: "6" },
  { label: "7", key: "7" },
  { label: "8", key: "8" },
  { label: "9", key: "9" },
  { label: "A", key: "A" },
  { label: "B", key: "B" },
  { label: "C", key: "C" },
  { label: "", key: "CONFIRM", variant: "confirm", icon: "check_circle" },
  { label: "0", key: "0" },
  { label: "", key: "CANCEL", variant: "cancel", icon: "cancel" },
];

export default function Keypad({ onKey, onVend, onReturn, machineState }: KeypadProps) {
  const canVend = machineState === "input_full";

  const handleKey = (key: KeyDef) => {
    if (key.key === "CONFIRM") {
      onVend();
    } else if (key.key === "CANCEL") {
      onReturn();
    } else {
      onKey(key.key);
    }
  };

  return (
    <div className="flex flex-col items-center gap-3 w-full">
      <div className="keypad-grid grid grid-cols-3 gap-2">
        {KEYS.map((key) => {
          const isConfirm = key.variant === "confirm";
          const isCancel = key.variant === "cancel";
          const isNormal = !isConfirm && !isCancel;

          return (
            <motion.button
              key={key.key}
              id={`key-${key.key}`}
              whileTap={{ scale: 0.9, y: 3 }}
              onClick={() => handleKey(key)}
              className={[
                "key-btn w-12 h-12 rounded-md flex items-center justify-center font-headline font-black text-base select-none",
                isNormal
                  ? "bg-stone-100 text-stone-900 shadow-[2px_4px_0px_rgba(0,0,0,0.25)] border-b-2 border-stone-300 hover:bg-stone-200 active:shadow-none"
                  : "",
                isConfirm
                  ? `rounded-md flex items-center justify-center shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)] scale-95 text-black ${
                      canVend ? "bg-green-400 hover:bg-green-300" : "bg-green-900/40 text-green-900/40 cursor-not-allowed"
                    }`
                  : "",
                isCancel
                  ? "bg-red-600 text-white shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)] scale-95 hover:bg-red-500"
                  : "",
              ].join(" ")}
            >
              {key.icon ? (
                <span className="material-symbols-outlined" style={{ fontSize: "20px" }}>
                  {key.icon}
                </span>
              ) : (
                key.label
              )}
            </motion.button>
          );
        })}
      </div>

      {/* D row of letter keys */}
      <div className="grid grid-cols-3 gap-2 w-full justify-items-center">
        {["D", "E", "F"].map((letter) => (
          <motion.button
            key={letter}
            id={`key-${letter}`}
            whileTap={{ scale: 0.9, y: 3 }}
            onClick={() => onKey(letter)}
            className="key-btn w-12 h-12 bg-stone-100 text-stone-900 shadow-[2px_4px_0px_rgba(0,0,0,0.25)] border-b-2 border-stone-300 hover:bg-stone-200 rounded-md flex items-center justify-center font-headline font-black text-base select-none"
          >
            {letter}
          </motion.button>
        ))}
      </div>

      {/* VEND Big Button */}
      <motion.button
        id="vend-button"
        whileTap={{ scale: 0.96, y: 6 }}
        onClick={onVend}
        disabled={!canVend}
        className={`w-full py-4 font-headline font-black rounded-xl uppercase tracking-tighter text-xl transition-all ${
          canVend
            ? "bg-primary text-white shadow-[0_6px_0_#7a040e] hover:brightness-110"
            : "bg-stone-400 text-stone-600 shadow-[0_4px_0_#888] cursor-not-allowed"
        }`}
      >
        VEND
      </motion.button>
    </div>
  );
}
