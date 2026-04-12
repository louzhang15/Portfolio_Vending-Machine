"use client";
import { useState, useCallback } from "react";
import { portfolioData, getItemById, validIds, PortfolioItem } from "@/data/portfolioData";

export type MachineState =
  | "idle"
  | "input_row"    // user typed one char (row letter)
  | "input_full"   // user typed full code e.g. A1
  | "dispensing"
  | "dispensed"
  | "invalid"
  | "collect";

export interface VendingMachineState {
  inputBuffer: string;
  machineState: MachineState;
  selectedItem: PortfolioItem | null;
  dispensedItem: PortfolioItem | null;
  isModalOpen: boolean;
  dispenseLogs: string[];
  tokenCount: number;
  collectGlowing: boolean;
}

export interface VendingMachineActions {
  pressKey: (key: string) => void;
  vend: () => void;
  collect: () => void;
  returnCoin: () => void;
  closeModal: () => void;
  runDiagnostics: () => void;
}

const INITIAL_TOKENS = 1250;

function getCRTMessage(
  state: MachineState,
  buffer: string
): string {
  switch (state) {
    case "idle":
      return "ENTER CODE...";
    case "input_row":
      return `INPUT: ${buffer}_`;
    case "input_full":
      return `INPUT: ${buffer} [VEND?]`;
    case "dispensing":
      return `DISPENSING ${buffer}...`;
    case "dispensed":
      return `DISPENSED! COLLECT.`;
    case "invalid":
      return `INVALID CODE: ${buffer}`;
    case "collect":
      return "ENJOY YOUR SELECTION";
    default:
      return "SYSTEM READY";
  }
}

export function useVendingMachine(): VendingMachineState & VendingMachineActions & { crtMessage: string } {
  const [inputBuffer, setInputBuffer] = useState("");
  const [machineState, setMachineState] = useState<MachineState>("idle");
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [dispensedItem, setDispensedItem] = useState<PortfolioItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [dispenseLogs, setDispenseLogs] = useState<string[]>([
    "SYS BOOT OK",
    "HARDWARE CHECK PASS",
    "READY FOR INPUT",
  ]);
  const [tokenCount, setTokenCount] = useState(INITIAL_TOKENS);
  const [collectGlowing, setCollectGlowing] = useState(false);

  const addLog = useCallback((msg: string) => {
    const ts = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    setDispenseLogs((prev) => [`[${ts}] ${msg}`, ...prev].slice(0, 20));
  }, []);

  const pressKey = useCallback(
    (key: string) => {
      const upperKey = key.toUpperCase();

      // Row letters A-Z
      const isRowLetter = /^[A-Z]$/.test(upperKey);
      // Slot numbers 1-9 & 0
      const isNumber = /^[0-9]$/.test(upperKey);

      if (machineState === "idle" || machineState === "invalid" || machineState === "collect") {
        if (isRowLetter) {
          setInputBuffer(upperKey);
          setMachineState("input_row");
          setDispensedItem(null);
          setSelectedItem(null);
          setCollectGlowing(false);
        }
        return;
      }

      if (machineState === "input_row") {
        if (isNumber) {
          const newBuffer = inputBuffer + upperKey;
          setInputBuffer(newBuffer);
          const item = getItemById(newBuffer);
          setSelectedItem(item ?? null);
          setMachineState("input_full");
        } else if (isRowLetter) {
          // Replace row
          setInputBuffer(upperKey);
          setMachineState("input_row");
        }
        return;
      }

      if (machineState === "input_full") {
        // Allow typing a new sequence
        if (isRowLetter) {
          setInputBuffer(upperKey);
          setMachineState("input_row");
          setSelectedItem(null);
        }
        return;
      }
    },
    [machineState, inputBuffer]
  );

  const vend = useCallback(() => {
    if (machineState !== "input_full") return;

    if (!validIds.has(inputBuffer)) {
      setMachineState("invalid");
      addLog(`INVALID CODE: ${inputBuffer}`);
      setTimeout(() => {
        setInputBuffer("");
        setMachineState("idle");
      }, 2000);
      return;
    }

    const item = getItemById(inputBuffer);
    if (!item) return;

    setMachineState("dispensing");
    addLog(`DISPENSING ${inputBuffer}: ${item.title}`);

    setTimeout(() => {
      setDispensedItem(item);
      setMachineState("dispensed");
      setCollectGlowing(true);
      setTokenCount((t) => Math.max(0, t - 1));
      addLog(`DISPENSED: ${item.title} — await collection`);
    }, 1200);
  }, [machineState, inputBuffer, addLog]);

  const collect = useCallback(() => {
    if (machineState === "dispensed" && dispensedItem) {
      setIsModalOpen(true);
      setCollectGlowing(false);
      setMachineState("collect");
      addLog(`COLLECTED: ${dispensedItem.title}`);
    }
  }, [machineState, dispensedItem, addLog]);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    setTimeout(() => {
      setInputBuffer("");
      setMachineState("idle");
      setSelectedItem(null);
    }, 300);
  }, []);

  const returnCoin = useCallback(() => {
    setInputBuffer("");
    setMachineState("idle");
    setSelectedItem(null);
    setDispensedItem(null);
    setCollectGlowing(false);
    addLog("COIN RETURNED — SESSION RESET");
  }, [addLog]);

  const runDiagnostics = useCallback(() => {
    addLog("--- DIAGNOSTICS ---");
    addLog(`ITEMS IN DB: ${portfolioData.length}`);
    addLog(`TOKENS: ${tokenCount}`);
    addLog(`STATE: ${machineState}`);
    addLog("ALL SYSTEMS NOMINAL");
  }, [addLog, tokenCount, machineState]);

  const crtMessage = getCRTMessage(machineState, inputBuffer);

  return {
    inputBuffer,
    machineState,
    selectedItem,
    dispensedItem,
    isModalOpen,
    dispenseLogs,
    tokenCount,
    collectGlowing,
    crtMessage,
    pressKey,
    vend,
    collect,
    returnCoin,
    closeModal,
    runDiagnostics,
  };
}
