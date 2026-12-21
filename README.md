# Portfolio Vending Machine

A portfolio site built as a retro vending machine. Type a slot code on the keypad, press vend, and the machine dispenses a project card.

## How it works

- **12 slots in 4 rows.** Row A holds internships, row B aerospace and mechanical projects, row C robotics and IoT, row D software and AI.
- **Keypad input.** Enter a code such as `B1`. The CRT screen shows each state: `ENTER CODE...`, `INPUT: B1 [VEND?]`, `DISPENSING B1...`.
- **Dispense and collect.** A valid code drops the item into the tray. Collecting it opens a modal with the project details, skills and links.
- **Extras.** A token counter, a coin return that resets the session, and a diagnostics log.

The whole machine runs from one state hook, `useVendingMachine`, with 7 states: idle, input row, input full, dispensing, dispensed, invalid and collect.

## Tech stack

Next.js 16, React 19, TypeScript, Tailwind CSS 4 and Framer Motion.

## Project structure

```
vend-o-matic/
└── src/
    ├── app/                  # Page and layout
    ├── components/           # Keypad, CRTScreen, DisplayChamber, ItemCell, ProjectModal and more
    ├── data/portfolioData.ts # The 12 items
    └── hooks/useVendingMachine.ts
```

## Getting started

```bash
cd vend-o-matic
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). To change what the machine sells, edit `src/data/portfolioData.ts`.

## Author

Built by [Louis Zhang](https://www.louiszhang.app). The current portfolio lives at [louiszhang.app](https://www.louiszhang.app).
