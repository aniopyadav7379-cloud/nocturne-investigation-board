import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Bell, Command, ChevronDown, Sparkles, Briefcase, FileStack } from "lucide-react";
import type { PageKey } from "../App";
import { cn } from "../lib/cn";
import { cases, evidenceNodes } from "../data/mockData";

const LABELS: Record<PageKey, string> = {
  dashboard: "Overview",
  cases: "Case Management",
  board: "Evidence Board",
  graph: "Relationship Graph",
  timeline: "Investigation Timeline",
  analytics: "Analytics",
  settings: "Settings",
};

export default function Topbar({
  page,
  setPage,
  onOpenPalette,
}: {
  page: PageKey;
  setPage: (p: PageKey) => void;
  onOpenPalette: () => void;
}) {
  const [caseOpen, setCaseOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { caseResults: [], evidenceResults: [] };
    return {
      caseResults: cases.filter((c) => c.title.toLowerCase().includes(q) || c.code.toLowerCase().includes(q)).slice(0, 4),
      evidenceResults: evidenceNodes.filter((e) => e.title.toLowerCase().includes(q) || e.subtitle.toLowerCase().includes(q)).slice(0, 4),
    };
  }, [query]);

  const showDropdown = focused && query.trim().length > 0;

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setFocused(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <header className="sticky top-4 z-30 mx-4 md:ml-24">
      <div className="glass-strong rounded-2xl px-4 md:px-5 py-3 flex items-center gap-3 md:gap-4">
        {/* breadcrumb */}
        <div className="hidden sm:flex items-center gap-1.5 font-mono text-[11px] text-mist uppercase tracking-wider min-w-0">
          <span>Nocturne</span>
          <motion.span
            key={page}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-fog flex items-center gap-1.5"
          >
            <ChevronDown size={12} className="-rotate-90 text-mist/60" />
            {LABELS[page]}
          </motion.span>
        </div>

        {/* case selector */}
        <div className="relative hidden lg:block">
          <button
            data-cursor="view"
            onClick={() => setCaseOpen((v) => !v)}
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-fog hover:border-indigo-400/40 transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
            Case #2024-0715
            <ChevronDown size={13} className={cn("text-mist transition-transform", caseOpen && "rotate-180")} />
          </button>
        </div>

        {/* search */}
        <div ref={wrapRef} className="relative flex-1 min-w-0">
          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-1.5">
            <Search size={15} className="text-mist shrink-0" />
            <input
              data-cursor="view"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              placeholder="Search evidence, cases, people…"
              className="bg-transparent outline-none text-sm placeholder:text-mist/70 w-full min-w-0"
            />
            <button
              onClick={onOpenPalette}
              data-cursor="open"
              className="hidden sm:flex items-center gap-1 text-[10px] font-mono text-mist border border-white/10 rounded-md px-1.5 py-0.5 shrink-0"
            >
              <Command size={10} /> K
            </button>
          </div>

          <AnimatePresence>
            {showDropdown && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.15 }}
                className="absolute left-0 right-0 mt-2 rounded-xl glass-strong overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-40"
              >
                {results.caseResults.length === 0 && results.evidenceResults.length === 0 && (
                  <p className="text-xs text-mist px-4 py-4">No matches for "{query}"</p>
                )}
                {results.caseResults.length > 0 && (
                  <div className="p-2">
                    <p className="px-2 py-1 text-[10px] font-mono uppercase tracking-wide text-mist">Cases</p>
                    {results.caseResults.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => {
                          setPage("cases");
                          setFocused(false);
                          setQuery("");
                        }}
                        className="w-full flex items-center gap-3 px-2 py-2 rounded-lg text-left hover:bg-white/[0.06] transition-colors"
                      >
                        <span className="grid place-items-center w-7 h-7 rounded-lg bg-white/5 border border-white/10 text-indigo-300 shrink-0">
                          <Briefcase size={13} />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs text-fog truncate">{c.title}</span>
                          <span className="block text-[10px] text-mist font-mono">{c.code}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                )}
                {results.evidenceResults.length > 0 && (
                  <div className="p-2 border-t border-white/8">
                    <p className="px-2 py-1 text-[10px] font-mono uppercase tracking-wide text-mist">Evidence</p>
                    {results.evidenceResults.map((e) => (
                      <button
                        key={e.id}
                        onClick={() => {
                          setPage("board");
                          setFocused(false);
                          setQuery("");
                        }}
                        className="w-full flex items-center gap-3 px-2 py-2 rounded-lg text-left hover:bg-white/[0.06] transition-colors"
                      >
                        <span className="grid place-items-center w-7 h-7 rounded-lg bg-white/5 border border-white/10 text-cyan-300 shrink-0">
                          <FileStack size={13} />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs text-fog truncate">{e.title}</span>
                          <span className="block text-[10px] text-mist truncate">{e.subtitle}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <button data-cursor="view" className="relative grid place-items-center w-9 h-9 rounded-xl border border-white/10 bg-white/5 text-mist hover:text-fog transition-colors shrink-0">
          <Bell size={16} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.9)]" />
        </button>

        <button data-cursor="view" className="hidden sm:grid place-items-center w-9 h-9 rounded-xl border border-white/10 bg-white/5 text-amber-300 shrink-0">
          <Sparkles size={15} />
        </button>

        <button
          data-cursor="open"
          onClick={() => setPage("settings")}
          className="relative w-9 h-9 rounded-xl overflow-hidden border border-white/10 shrink-0 bg-gradient-to-br from-indigo-500 to-violet-500 grid place-items-center font-display text-xs font-semibold text-white"
        >
          AK
        </button>
      </div>
    </header>
  );
}
