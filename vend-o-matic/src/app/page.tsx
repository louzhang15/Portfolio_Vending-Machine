"use client";

import { useEffect, useCallback } from "react";
import { useVendingMachine } from "@/hooks/useVendingMachine";
import { portfolioData, PortfolioItem } from "@/data/portfolioData";
import TopBar from "@/components/TopBar";
import MechanicalSidebar from "@/components/MechanicalSidebar";
import DisplayChamber from "@/components/DisplayChamber";
import SelectionUnit from "@/components/SelectionUnit";
import BottomActionBar from "@/components/BottomActionBar";
import BottomNav from "@/components/BottomNav";
import ProjectModal from "@/components/ProjectModal";

export default function Home() {
  const vm = useVendingMachine();

  // Handle item click in display chamber → pre-fill keypad
  const handleItemClick = useCallback(
    (item: PortfolioItem) => {
      // Type the code character by character
      const row = item.id[0];
      const num = item.id[1];
      vm.pressKey(row);
      vm.pressKey(num);
    },
    [vm]
  );

  // Physical keyboard support
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const key = e.key.toUpperCase();

      if (key === "ENTER") {
        vm.vend();
        return;
      }
      if (key === "ESCAPE" || key === "BACKSPACE") {
        if (vm.isModalOpen) {
          vm.closeModal();
        } else {
          vm.returnCoin();
        }
        return;
      }
      // Alphanumeric keys
      if (/^[A-Z0-9]$/.test(key)) {
        vm.pressKey(key);
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [vm]);

  const dispensingId =
    vm.machineState === "dispensing" || vm.machineState === "dispensed"
      ? vm.dispensedItem?.id ?? vm.selectedItem?.id ?? null
      : null;

  const selectedId =
    vm.machineState === "input_full" ? vm.selectedItem?.id ?? null : null;

  const canCollect =
    vm.machineState === "dispensed" || vm.machineState === "collect";

  return (
    <>
      {/* ── Top Bar ── */}
      <TopBar tokenCount={vm.tokenCount} />

      {/*
        ── Desktop Layout ──
        Header (fixed) → [Gear Sidebar] [Display Chamber] [Selection Unit]
        ── Mobile Layout ──
        Header → Display Chamber stacked → Selection Unit below
      */}
      <main className="pt-16 md:pt-20 pb-36 md:pb-24 px-3 md:px-6 max-w-7xl mx-auto min-h-screen">
        {/* Desktop: horizontal 3-column layout */}
        <div className="hidden md:flex gap-6 h-[calc(100vh-5rem-5rem)]">
          <MechanicalSidebar />

          {/* Center display */}
          <div className="flex-1 relative bg-primary-container rounded-3xl p-4 shadow-2xl border-x-[12px] border-primary flex flex-col">
            {/* Corner bolts */}
            <div className="absolute top-3 left-3 w-3 h-3 bg-red-900 rounded-full shadow-inner" />
            <div className="absolute top-3 right-3 w-3 h-3 bg-red-900 rounded-full shadow-inner" />
            <div className="absolute bottom-3 left-3 w-3 h-3 bg-red-900 rounded-full shadow-inner" />
            <div className="absolute bottom-3 right-3 w-3 h-3 bg-red-900 rounded-full shadow-inner" />

            <DisplayChamber
              items={portfolioData}
              dispensingId={dispensingId}
              selectedId={selectedId}
              onItemClick={handleItemClick}
            />
          </div>

          {/* Right selection panel */}
          <SelectionUnit
            crtMessage={vm.crtMessage}
            machineState={vm.machineState}
            logs={vm.dispenseLogs}
            onKey={vm.pressKey}
            onVend={vm.vend}
            onReturn={vm.returnCoin}
          />
        </div>

        {/* Mobile: vertical stacked layout */}
        <div className="flex flex-col md:hidden gap-4">
          {/* Display Chamber (compact) */}
          <div className="relative bg-primary-container rounded-2xl p-3 shadow-2xl border-x-[8px] border-primary">
            {/* Corner bolts */}
            <div className="absolute top-2 left-2 w-2 h-2 bg-red-900 rounded-full shadow-inner" />
            <div className="absolute top-2 right-2 w-2 h-2 bg-red-900 rounded-full shadow-inner" />
            <div className="absolute bottom-2 left-2 w-2 h-2 bg-red-900 rounded-full shadow-inner" />
            <div className="absolute bottom-2 right-2 w-2 h-2 bg-red-900 rounded-full shadow-inner" />
            <div style={{ height: "calc(100vw * 0.8)", minHeight: "280px", maxHeight: "420px" }}>
              <DisplayChamber
                items={portfolioData}
                dispensingId={dispensingId}
                selectedId={selectedId}
                onItemClick={handleItemClick}
              />
            </div>
          </div>

          {/* Selection unit (bottom half — handheld console) */}
          <SelectionUnit
            crtMessage={vm.crtMessage}
            machineState={vm.machineState}
            logs={vm.dispenseLogs}
            onKey={vm.pressKey}
            onVend={vm.vend}
            onReturn={vm.returnCoin}
          />
        </div>
      </main>

      {/* ── Fixed Overlays ── */}
      <BottomActionBar
        onCollect={vm.collect}
        onReturn={vm.returnCoin}
        onDiagnostics={vm.runDiagnostics}
        collectGlowing={vm.collectGlowing}
        canCollect={canCollect}
      />

      <BottomNav activeTab="home" />

      {/* ── Project Modal ── */}
      <ProjectModal
        item={vm.dispensedItem}
        isOpen={vm.isModalOpen}
        onClose={vm.closeModal}
      />
    </>
  );
}
