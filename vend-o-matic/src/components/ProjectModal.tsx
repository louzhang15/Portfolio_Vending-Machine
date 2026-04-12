"use client";
import { motion, AnimatePresence } from "framer-motion";
import { PortfolioItem } from "@/data/portfolioData";

interface ProjectModalProps {
  item: PortfolioItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectModal({ item, isOpen, onClose }: ProjectModalProps) {
  if (!item) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[100]"
            onClick={onClose}
          />

          {/* Modal panel */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.85, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-0 z-[101] flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full max-w-lg bg-surface-container-lowest rounded-2xl overflow-hidden shadow-2xl border-2 border-outline-variant flex flex-col max-h-[90vh]">
              {/* Header strip */}
              <div
                className="px-6 pt-6 pb-4 relative"
                style={{
                  background: `linear-gradient(135deg, ${item.color}cc, ${item.color}88)`,
                }}
              >
                <button
                  id="modal-close"
                  onClick={onClose}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/20 flex items-center justify-center hover:bg-black/40 transition-colors text-white"
                >
                  <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>close</span>
                </button>

                {/* Item ID Badge */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="text-5xl">{item.emoji}</div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className="font-mono text-xs font-bold px-2 py-0.5 rounded-full bg-black/30 text-white"
                      >
                        {item.id}
                      </span>
                      <span className="font-mono text-xs text-white/70 uppercase">
                        {item.category}
                      </span>
                    </div>
                    <h2 className="font-headline font-black text-2xl text-white leading-tight drop-shadow">
                      {item.title}
                    </h2>
                    <p className="font-body text-sm text-white/80">{item.subtitle}</p>
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="overflow-y-auto flex-1 px-6 py-5 flex flex-col gap-5">
                {/* Tech Stack */}
                <div>
                  <h3 className="font-label font-bold text-xs uppercase tracking-widest text-on-surface-variant mb-2 flex items-center gap-1">
                    <span className="material-symbols-outlined text-primary" style={{ fontSize: "14px" }}>
                      build
                    </span>
                    Tech Stack
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="font-mono text-[11px] font-bold px-2.5 py-1 rounded-md border"
                        style={{
                          borderColor: item.color + "66",
                          backgroundColor: item.color + "11",
                          color: item.color,
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Divider */}
                <div className="h-px bg-outline-variant" />

                {/* Description */}
                <div>
                  <h3 className="font-label font-bold text-xs uppercase tracking-widest text-on-surface-variant mb-2 flex items-center gap-1">
                    <span className="material-symbols-outlined text-primary" style={{ fontSize: "14px" }}>
                      description
                    </span>
                    Project Brief
                  </h3>
                  <p className="font-body text-sm text-on-surface leading-relaxed">
                    {item.details}
                  </p>
                </div>

                {/* Technical Data Row */}
                <div className="bg-surface-container rounded-lg p-3 border border-outline-variant">
                  <div className="grid grid-cols-2 gap-2">
                    <DataField label="Item Code" value={item.id} mono />
                    <DataField label="Category" value={item.category} />
                    <DataField label="Skills Count" value={`${item.skills.length} modules`} mono />
                    <DataField label="Status" value="VERIFIED ✓" mono />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  {item.github ? (
                    <a
                      href={item.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-headline font-bold text-sm text-white transition-all hover:brightness-110 active:scale-95"
                      style={{ backgroundColor: item.color }}
                    >
                      <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>
                        code
                      </span>
                      GitHub
                    </a>
                  ) : (
                    <div className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-headline font-bold text-sm text-stone-400 border-2 border-stone-200 cursor-not-allowed">
                      <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>code</span>
                      PRIVATE
                    </div>
                  )}

                  {item.demo ? (
                    <a
                      href={item.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-headline font-bold text-sm border-2 transition-all hover:brightness-110 active:scale-95"
                      style={{ borderColor: item.color, color: item.color }}
                    >
                      <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>
                        open_in_new
                      </span>
                      Live Demo
                    </a>
                  ) : (
                    <div className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-headline font-bold text-sm text-stone-400 border-2 border-stone-200 cursor-not-allowed">
                      <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>open_in_new</span>
                      COMING SOON
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function DataField({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div>
      <div className="text-[9px] font-mono uppercase text-on-surface-variant tracking-wider mb-0.5">
        {label}
      </div>
      <div
        className={`text-xs font-bold text-on-surface ${mono ? "font-mono" : "font-label"}`}
      >
        {value}
      </div>
    </div>
  );
}
