import { motion } from "framer-motion";
import { LayoutGrid, Briefcase, ShieldHalf, Share2, CalendarClock, BarChart3 } from "lucide-react";
import type { PageKey } from "../App";
import { cn } from "../lib/cn";

const NAV: { key: PageKey; icon: typeof LayoutGrid; label: string }[] = [
  { key: "dashboard", icon: LayoutGrid, label: "Home" },
  { key: "cases", icon: Briefcase, label: "Cases" },
  { key: "board", icon: ShieldHalf, label: "Board" },
  { key: "graph", icon: Share2, label: "Graph" },
  { key: "timeline", icon: CalendarClock, label: "Time" },
  { key: "analytics", icon: BarChart3, label: "Stats" },
];

export default function MobileNav({ page, setPage }: { page: PageKey; setPage: (p: PageKey) => void }) {
  return (
    <nav className="md:hidden fixed bottom-4 left-4 right-4 z-40 glass-strong rounded-2xl px-2 py-2 flex justify-between">
      {NAV.map(({ key, icon: Icon, label }) => {
        const active = page === key;
        return (
          <button
            key={key}
            onClick={() => setPage(key)}
            className="relative flex-1 flex flex-col items-center gap-1 py-1.5 rounded-xl"
          >
            {active && (
              <motion.div
                layoutId="mobile-active"
                className="absolute inset-0 rounded-xl bg-gradient-to-br from-indigo-500/25 to-cyan-400/20 border border-indigo-400/40"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <Icon size={16} className={cn("relative z-10", active ? "text-cyan-300" : "text-mist")} />
            <span className={cn("relative z-10 text-[9px]", active ? "text-cyan-300" : "text-mist")}>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
