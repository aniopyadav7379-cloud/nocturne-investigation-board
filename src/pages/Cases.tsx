import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Clock, User } from "lucide-react";
import { cases as initialCases, type CaseItem, type CaseStatus } from "../data/mockData";
import { cn } from "../lib/cn";

const COLUMNS: { key: CaseStatus; label: string; dot: string }[] = [
  { key: "not-started", label: "Not Started", dot: "bg-slate-400" },
  { key: "in-progress", label: "In Progress", dot: "bg-amber-400" },
  { key: "completed", label: "Completed", dot: "bg-emerald-400" },
];

const PRIORITY_STYLE: Record<CaseItem["priority"], string> = {
  low: "text-slate-300 bg-slate-400/10 border-slate-400/20",
  medium: "text-cyan-300 bg-cyan-400/10 border-cyan-400/20",
  high: "text-amber-300 bg-amber-400/10 border-amber-400/20",
  critical: "text-red-300 bg-red-400/10 border-red-400/20",
};

export default function Cases() {
  const [items, setItems] = useState<CaseItem[]>(initialCases);
  const [dragId, setDragId] = useState<string | null>(null);
  const [overCol, setOverCol] = useState<CaseStatus | null>(null);

  const moveCase = (id: string, status: CaseStatus) => {
    setItems((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="font-display text-2xl font-semibold text-fog">Case Management</h1>
          <p className="text-sm text-mist mt-1">Drag cases between stages to update their status.</p>
        </div>
        <button
          data-cursor="open"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-4 py-2 text-sm font-medium text-white shadow-[0_0_24px_rgba(99,102,241,0.35)] hover:shadow-[0_0_36px_rgba(168,85,247,0.45)] transition-shadow"
        >
          <Plus size={15} /> New Case
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
        {COLUMNS.map((col) => {
          const colItems = items.filter((c) => c.status === col.key);
          const isOver = overCol === col.key;
          return (
            <div
              key={col.key}
              onDragOver={(e) => {
                e.preventDefault();
                setOverCol(col.key);
              }}
              onDragLeave={() => setOverCol((c) => (c === col.key ? null : c))}
              onDrop={(e) => {
                e.preventDefault();
                if (dragId) moveCase(dragId, col.key);
                setOverCol(null);
                setDragId(null);
              }}
              className={cn(
                "rounded-2xl p-3 min-h-[520px] border transition-colors duration-200",
                isOver ? "border-cyan-400/50 bg-cyan-400/[0.04]" : "border-white/[0.06] bg-white/[0.015]"
              )}
            >
              <div className="flex items-center justify-between px-2 py-2 mb-2">
                <span className="flex items-center gap-2 text-sm font-medium text-fog">
                  <span className={cn("w-2 h-2 rounded-full", col.dot)} />
                  {col.label}
                </span>
                <span className="text-xs font-mono text-mist">{colItems.length}</span>
              </div>

              <AnimatePresence>
                <div className="space-y-3">
                  {colItems.map((c) => (
                    <motion.div
                      key={c.id}
                      layout
                      layoutId={c.id}
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: dragId === c.id ? 0.4 : 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      draggable
                      data-cursor="drag"
                      onDragStart={() => setDragId(c.id)}
                      onDragEnd={() => setDragId(null)}
                      whileHover={{ y: -3 }}
                      className="cursor-grab active:cursor-grabbing rounded-xl glass p-4 group"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono text-[10px] text-mist">{c.code}</span>
                        <span className={cn("text-[10px] px-2 py-0.5 rounded-full border capitalize", PRIORITY_STYLE[c.priority])}>
                          {c.priority}
                        </span>
                      </div>
                      <h4 className="text-sm font-medium text-fog leading-snug mb-1 group-hover:text-cyan-300 transition-colors">
                        {c.title}
                      </h4>
                      <p className="text-xs text-mist leading-relaxed mb-3 line-clamp-2">{c.description}</p>
                      <div className="flex items-center justify-between text-[11px] text-mist">
                        <span className="flex items-center gap-1">
                          <User size={11} /> {c.lead}
                        </span>
                        <span className="flex items-center gap-1 font-mono">
                          <Clock size={11} /> {c.updatedAt}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1 mt-3">
                        {c.tags.map((t) => (
                          <span key={t} className="text-[10px] rounded-full bg-white/5 border border-white/10 text-mist px-2 py-0.5">
                            {t}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </AnimatePresence>

              {colItems.length === 0 && (
                <div className="grid place-items-center h-32 rounded-xl border border-dashed border-white/10 text-xs text-mist">
                  Drop a case here
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
