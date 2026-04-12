export interface PortfolioItem {
  id: string;          // e.g. "A1" — row letter + slot number
  category: string;
  title: string;
  subtitle: string;
  skills: string[];
  details: string;
  github?: string;
  demo?: string;
  emoji: string;       // fallback display icon
  color: string;       // accent color for the item card
}

export const portfolioData: PortfolioItem[] = [
  // ── ROW A: INTERNSHIPS ──────────────────────────────────────────────────────
  {
    id: "A1",
    category: "Internship",
    title: "Tesla",
    subtitle: "Cell Engineering",
    skills: ["Manufacturing", "Automation", "Lean Six Sigma", "Python"],
    details:
      "Manufacturing Engineering Intern at the Nevada Gigafactory. Worked on battery cell production line optimization, reducing cycle time by 12% through targeted automation improvements. Collaborated cross-functionally with cell chemistry and robotics teams.",
    emoji: "⚡",
    color: "#cc0000",
  },
  {
    id: "A2",
    category: "Internship",
    title: "Lockheed Martin",
    subtitle: "Mechanical Design",
    skills: ["CAD", "Structural Analysis", "CATIA", "GD&T"],
    details:
      "Mechanical Engineering Intern focusing on airframe structural design. Performed FEA on composite panels and contributed to design documentation for classified airframe programs. Delivered detailed CAD assemblies with full tolerance stack-up analysis.",
    emoji: "✈️",
    color: "#1a3a6b",
  },
  {
    id: "A3",
    category: "Internship",
    title: "Future Role",
    subtitle: "Coming Soon",
    skills: ["Engineering"],
    details:
      "Placeholder for future professional growth. Watch this space for the next chapter of the engineering journey.",
    emoji: "🚀",
    color: "#5b403d",
  },

  // ── ROW B: AERO & MECH ──────────────────────────────────────────────────────
  {
    id: "B1",
    category: "Aero/Mech",
    title: "CSA Lunar",
    subtitle: "Produce Transport",
    skills: ["Arduino", "CATIA", "Systems Integration", "Prototyping"],
    details:
      "Lunar produce-transport prototype for the Canadian Space Agency (LEAP program). Designed a pressurized cargo module with active thermal regulation. Prototyped and validated in simulated lunar gravity conditions using counterweight rigs.",
    emoji: "🌕",
    color: "#b8860b",
  },
  {
    id: "B2",
    category: "Aero/Mech",
    title: "Axial Piston",
    subtitle: "Hydraulic Pump",
    skills: ["AutoCAD", "CFD Simulation", "MATLAB", "Manufacturing"],
    details:
      "Modeled and optimized a high-performance axial piston hydraulic pump. Achieved 18% efficiency gain through port geometry optimization. Full CFD simulation pipeline built in ANSYS Fluent with automated parametric sweeps.",
    emoji: "⚙️",
    color: "#4a4a4a",
  },
  {
    id: "B3",
    category: "Aero/Mech",
    title: "Oronos Poly",
    subtitle: "Payload Integration",
    skills: ["Systems Engineering", "Aerodynamics", "SOLIDWORKS", "Testing"],
    details:
      "Integration lead for student rocket payload systems with Oronos Polytechnique. Managed payload bay design, vibration isolation mounts, and ejection mechanism. Rocket flew successfully at Spaceport America Cup.",
    emoji: "🛸",
    color: "#005d16",
  },

  // ── ROW C: ROBOTICS & IOT ───────────────────────────────────────────────────
  {
    id: "C1",
    category: "Robotics",
    title: "ResQ-Link",
    subtitle: "Digital Triage",
    skills: ["NFC", "SOLIDWORKS", "Embedded C", "Medical Design"],
    details:
      "Ruggedized medical silicone band for mass casualty triage events. Integrates passive NFC tags with encrypted patient data readable by first responders. Designed for IP68 waterproofing and 72h battery life.",
    emoji: "🏥",
    color: "#c62828",
  },
  {
    id: "C2",
    category: "Robotics",
    title: "Nursie",
    subtitle: "Fall Detection",
    skills: ["Python", "mmWave Radar", "Signal Processing", "IoT"],
    details:
      "Sensor fusion system using TI mmWave radar and vibration accelerometers for elderly fall detection. Achieves 94% detection accuracy with sub-2s alert latency. Integrates with nurse call systems via MQTT.",
    emoji: "📡",
    color: "#1565c0",
  },
  {
    id: "C3",
    category: "Robotics",
    title: "RoboHacks",
    subtitle: "Reforestation",
    skills: ["C++", "ROS2", "Computer Vision", "Mechatronics"],
    details:
      "5th-place autonomous seed-planting robot at RoboHacks 2024. Implemented SLAM-based navigation with a custom soil auger end-effector. Planted 47 seed pods in 15 minutes during the competition run.",
    emoji: "🌱",
    color: "#2e7d32",
  },

  // ── ROW D: DIGITAL & AI ─────────────────────────────────────────────────────
  {
    id: "D1",
    category: "AI/Digital",
    title: "CRM Tool",
    subtitle: "Accenture / AOTC",
    skills: ["Next.js", "Gemini AI", "Google Sheets API", "TypeScript"],
    details:
      "AI-powered CRM outreach tool for La Centrale Agricole urban farming co-op. Parses LinkedIn profiles, generates personalized cold emails with Gemini, and auto-logs all correspondence to Google Sheets. Built for Accenture's innovation program.",
    emoji: "🤖",
    color: "#6a1b9a",
    demo: "#",
  },
  {
    id: "D2",
    category: "AI/Digital",
    title: "MechPrep",
    subtitle: "Interview Prep",
    skills: ["React", "Three.js", "Blender", "Node.js"],
    details:
      "Interactive 3D CAD platform for mechanical engineering interview preparation. Features real-time 3D model manipulation, timed design challenges, and AI-powered feedback on engineering drawings.",
    emoji: "🎯",
    color: "#e65100",
  },
  {
    id: "D3",
    category: "AI/Digital",
    title: "LazyCare",
    subtitle: "Health Assistant",
    skills: ["FastAPI", "NLP", "Fine-tuning", "React Native"],
    details:
      "AI health assistant with a fine-tuned LLM for personalized symptom triage and lifestyle coaching. HIPAA-compliant data handling. Integrated with wearable APIs for passive health monitoring.",
    emoji: "💊",
    color: "#00695c",
  },
];

/** Group items by their row letter (first char of id) */
export function groupByRow(
  items: PortfolioItem[]
): Record<string, PortfolioItem[]> {
  return items.reduce<Record<string, PortfolioItem[]>>((acc, item) => {
    const row = item.id[0];
    if (!acc[row]) acc[row] = [];
    acc[row].push(item);
    return acc;
  }, {});
}

/** Get a single item by id */
export function getItemById(id: string): PortfolioItem | undefined {
  return portfolioData.find((item) => item.id === id);
}

/** All valid ids */
export const validIds = new Set(portfolioData.map((item) => item.id));
