"use client";
import TokenCounter from "./TokenCounter";

interface TopBarProps {
  tokenCount: number;
}

export default function TopBar({ tokenCount }: TopBarProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-red-800 text-red-50 flex justify-between items-center w-full px-4 md:px-6 py-3 md:py-4 rounded-b-xl border-b-4 border-red-900 shadow-[inset_0_-4px_10px_rgba(0,0,0,0.3)]">
      {/* Logo */}
      <div className="flex items-center gap-4">
        <span className="text-xl md:text-3xl font-black text-red-100 italic tracking-widest drop-shadow-[2px_2px_0px_rgba(0,0,0,0.5)] font-headline uppercase">
          VEND-O-MATIC
        </span>
        <span className="hidden sm:block text-[10px] font-mono text-red-300/70 uppercase tracking-wider">
          Engineering Portfolio v2.0
        </span>
      </div>

      {/* Token Counter */}
      <TokenCounter count={tokenCount} />

      {/* Toll icon */}
      <div className="flex items-center gap-4">
        <span className="material-symbols-outlined text-red-300 hover:brightness-110 transition-all cursor-pointer hidden sm:block">
          toll
        </span>
        <span className="hidden sm:flex items-center gap-1 text-[10px] font-mono text-red-300/60">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse inline-block"></span>
          ONLINE
        </span>
      </div>
    </header>
  );
}
