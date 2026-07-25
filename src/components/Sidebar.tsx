import { motion } from "framer-motion";
import {
  LayoutGrid,
  Briefcase,
  Share2,
  CalendarClock,
  BarChart3,
  Settings,
  ShieldHalf,
} from "lucide-react";
import { cn } from "../lib/cn";
import type { PageKey } from "../App";

const NAV: { key: PageKey; label: string; icon: typeof LayoutGrid }[] = [
  { key: "dashboard", label: "Dashboard", icon: LayoutGrid },
  { key: "cases", label: "Cases", icon: Briefcase },
  { key: "board", label: "Evidence Board", icon: ShieldHalf },
  { key: "graph", label: "Relationship Graph", icon: Share2 },
  { key: "timeline", label: "Timeline", icon: CalendarClock },
  { key: "analytics", label: "Analytics", icon: BarChart3 },
];

export default function Sidebar({
  page,
  setPage,
}: {
  page: PageKey;
  setPage: (p: PageKey) => void;
}) {
  return (
    <motion.aside
      initial={{ x: -40, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="group fixed left-4 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center gap-2 rounded-2xl glass-strong py-5 px-3 transition-[width,padding] duration-300 ease-out hover:px-4"
    >
      <div className="mb-3 grid place-items-center w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 shadow-[0_0_20px_rgba(99,102,241,0.5)]">
        <span className="font-display font-bold text-sm text-white">N</span>
      </div>

      {NAV.map(({ key, label, icon: Icon }) => {
        const active = page === key;
        return (
          <button
            key={key}
            data-cursor="view"
            onClick={() => setPage(key)}
            aria-label={label}
            aria-current={active}
            className="relative flex items-center"
          >
            {active && (
              <motion.div
                layoutId="sidebar-active"
                className="absolute -inset-1 rounded-xl bg-gradient-to-br from-indigo-500/25 to-cyan-400/20 border border-indigo-400/40 shadow-[0_0_18px_rgba(99,102,241,0.45)]"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <span
              className={cn(
                "relative z-10 grid place-items-center w-10 h-10 rounded-xl transition-colors",
                active ? "text-cyan-300" : "text-mist hover:text-fog"
              )}
            >
              <Icon size={18} strokeWidth={1.8} />
            </span>
            <span
              className={cn(
                "pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-lg glass-strong px-3 py-1.5 text-xs font-medium text-fog opacity-0 -translate-x-1 transition-all duration-200",
                "group-hover:opacity-100 group-hover:translate-x-0",
                "peer-hover:opacity-100"
              )}
              style={{ transitionDelay: "40ms" }}
            >
              {label}
            </span>
          </button>
        );
      })}

      <div className="mt-3 pt-3 border-t border-white/8 w-full flex justify-center">
        <button
          data-cursor="view"
          onClick={() => setPage("settings")}
          aria-label="Settings"
          aria-current={page === "settings"}
          className={cn(
            "grid place-items-center w-10 h-10 rounded-xl transition-colors",
            page === "settings" ? "text-cyan-300" : "text-mist hover:text-fog"
          )}
        >
          <Settings size={18} strokeWidth={1.8} />
        </button>
      </div>
    </motion.aside>
  );
}
