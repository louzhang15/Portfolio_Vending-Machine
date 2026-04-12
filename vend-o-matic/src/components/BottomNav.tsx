"use client";

interface BottomNavProps {
  activeTab?: string;
}

const NAV_ITEMS = [
  { id: "home", label: "HOME", icon: "home", href: "#" },
  { id: "tokens", label: "TOKENS", icon: "generating_tokens", href: "#" },
  { id: "wallet", label: "WALLET", icon: "account_balance_wallet", href: "#" },
  { id: "settings", label: "SETTINGS", icon: "settings", href: "#" },
];

export default function BottomNav({ activeTab = "home" }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-2 pt-2 bg-red-900/90 backdrop-blur-md h-16 md:h-20 rounded-t-3xl border-t-2 border-red-400/30 shadow-[0_-10px_30px_rgba(0,0,0,0.4)]">
      {NAV_ITEMS.map((item) => {
        const isActive = item.id === activeTab;
        return (
          <a
            key={item.id}
            id={`nav-${item.id}`}
            href={item.href}
            className={[
              "flex flex-col items-center justify-center rounded-xl px-3 md:px-6 py-1.5 md:py-2 transition-all active:scale-95 duration-100",
              isActive
                ? "bg-white/20 text-white ring-1 ring-white/50"
                : "text-red-200/70 hover:bg-white/10",
            ].join(" ")}
          >
            <span className="material-symbols-outlined" style={{ fontSize: "22px" }}>
              {item.icon}
            </span>
            <span className="font-headline font-bold text-[9px] tracking-widest mt-0.5">
              {item.label}
            </span>
          </a>
        );
      })}
    </nav>
  );
}
