import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Search, ArrowRight, LayoutGrid, Briefcase, Share2, CalendarClock, BarChart3, ShieldHalf, Settings } from "lucide-react";
import type { PageKey } from "../App";

const ITEMS: { key: PageKey; label: string; icon: typeof LayoutGrid; hint: string }[] = [
  { key: "dashboard", label: "Go to Overview", icon: LayoutGrid, hint: "Dashboard" },
  { key: "cases", label: "Go to Case Management", icon: Briefcase, hint: "Cases" },
  { key: "board", label: "Go to Evidence Board", icon: ShieldHalf, hint: "Canvas" },
  { key: "graph", label: "Go to Relationship Graph", icon: Share2, hint: "Graph" },
  { key: "timeline", label: "Go to Investigation Timeline", icon: CalendarClock, hint: "Timeline" },
  { key: "analytics", label: "Go to Analytics", icon: BarChart3, hint: "Charts" },
  { key: "settings", label: "Go to Settings", icon: Settings, hint: "Settings" },
];

export default function CommandPalette({
  open,
  onClose,
  onNavigate,
}: {
  open: boolean;
  onClose: () => void;
  onNavigate: (p: PageKey) => void;
}) {
  const [query, setQuery] = useState("");
  const filtered = ITEMS.filter((i) => i.label.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-start justify-center pt-[14vh] px-4 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 340, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl glass-strong overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-white/10">
              <Search size={16} className="text-mist" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section, case, or evidence item…"
                className="flex-1 bg-transparent outline-none text-sm placeholder:text-mist/70"
              />
              <kbd className="text-[10px] font-mono text-mist border border-white/10 rounded px-1.5 py-0.5">ESC</kbd>
            </div>
            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.map((item, idx) => (
                <motion.button
                  key={item.key}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.02 }}
                  onClick={() => {
                    onNavigate(item.key);
                    onClose();
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-fog hover:bg-white/[0.06] transition-colors group"
                >
                  <span className="grid place-items-center w-8 h-8 rounded-lg bg-white/5 border border-white/10 text-indigo-300 group-hover:text-cyan-300 transition-colors">
                    <item.icon size={14} />
                  </span>
                  <span className="flex-1 text-left">{item.label}</span>
                  <span className="text-[10px] font-mono text-mist">{item.hint}</span>
                  <ArrowRight size={13} className="text-mist opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all" />
                </motion.button>
              ))}
              {filtered.length === 0 && (
                <p className="text-center text-sm text-mist py-8">No matches. Try a different term.</p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
