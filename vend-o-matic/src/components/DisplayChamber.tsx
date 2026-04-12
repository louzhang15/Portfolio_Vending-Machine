"use client";
import { groupByRow, PortfolioItem } from "@/data/portfolioData";
import ItemCell from "./ItemCell";

interface DisplayChamberProps {
  dispensingId: string | null;
  selectedId: string | null;
  onItemClick: (item: PortfolioItem) => void;
  items: PortfolioItem[];
}

const ROW_LABELS: Record<string, string> = {
  A: "INTERNSHIPS",
  B: "AERO / MECH",
  C: "ROBOTICS & IOT",
  D: "DIGITAL & AI",
  E: "PROJECTS",
  F: "RESEARCH",
};

export default function DisplayChamber({
  dispensingId,
  selectedId,
  onItemClick,
  items,
}: DisplayChamberProps) {
  const grouped = groupByRow(items);
  const rows = Object.keys(grouped).sort();

  return (
    <div className="relative flex-1 bg-surface-container-highest rounded-xl inner-recess overflow-hidden border-4 border-red-950/20">
      {/* Interior shelf rows */}
      <div
        className="flex flex-col h-full"
        style={{ gridTemplateRows: `repeat(${rows.length}, 1fr)` }}
      >
        {rows.map((rowKey, rowIdx) => {
          const rowItems = grouped[rowKey];
          const isLastRow = rowIdx === rows.length - 1;

          return (
            <div
              key={rowKey}
              className={`
                relative flex items-end justify-around px-4 pb-3 pt-2
                bg-gradient-to-t from-black/5 to-transparent
                flex-1
                ${!isLastRow ? "border-b border-black/10" : ""}
              `}
            >
              {/* Row label on left */}
              <div className="absolute left-2 top-2 flex items-center gap-1">
                <span className="font-mono text-[9px] font-bold text-primary opacity-70">
                  {rowKey}
                </span>
                <span className="font-headline text-[8px] text-stone-500/60 uppercase tracking-wider hidden md:block">
                  {ROW_LABELS[rowKey] ?? ""}
                </span>
              </div>

              {/* Items */}
              <div className="flex items-end justify-around gap-2 md:gap-6 w-full mt-4">
                {rowItems.map((item) => (
                  <ItemCell
                    key={item.id}
                    item={item}
                    isDispensing={dispensingId === item.id}
                    isSelected={selectedId === item.id}
                    onClick={() => onItemClick(item)}
                  />
                ))}
              </div>

              {/* Shelf line */}
              {!isLastRow && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-black/20 to-transparent" />
              )}
            </div>
          );
        })}
      </div>

      {/* Glass reflection overlay */}
      <div className="absolute inset-0 glass-reflection pointer-events-none" />
      <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.3)] pointer-events-none" />
    </div>
  );
}
