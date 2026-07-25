import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Circle, Loader2 } from "lucide-react";
import { timelineEvents } from "../data/mockData";
import { cn } from "../lib/cn";

const STATUS_STYLE = {
  done: { ring: "border-emerald-400 bg-emerald-400/15 text-emerald-300", line: "bg-emerald-400" },
  current: { ring: "border-amber-400 bg-amber-400/15 text-amber-300", line: "bg-amber-400" },
  upcoming: { ring: "border-white/15 bg-white/5 text-mist", line: "bg-white/10" },
} as const;

export default function Timeline() {
  const [active, setActive] = useState<string | null>("t-4");
  const doneCount = timelineEvents.filter((e) => e.status === "done").length;
  const progress = (doneCount / timelineEvents.length) * 100;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-semibold text-fog">Investigation Timeline</h1>
        <p className="text-sm text-mist mt-1">Key milestones for case #2024-0715 · Harborview Fraud Ring.</p>
      </div>

      <div className="rounded-2xl glass p-6 md:p-10 overflow-x-auto">
        <div className="min-w-[900px] relative">
          {/* base line */}
          <div className="absolute top-6 left-0 right-0 h-[2px] bg-white/8 rounded-full" />
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-6 left-0 h-[2px] rounded-full bg-gradient-to-r from-indigo-400 via-cyan-400 to-emerald-400 shadow-[0_0_12px_rgba(34,211,238,0.6)]"
          />

          <div className="relative flex justify-between">
            {timelineEvents.map((e, i) => {
              const style = STATUS_STYLE[e.status];
              const isActive = active === e.id;
              return (
                <div key={e.id} className="flex flex-col items-center w-40 shrink-0">
                  <motion.button
                    data-cursor="view"
                    onClick={() => setActive((a) => (a === e.id ? null : e.id))}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    whileHover={{ scale: 1.15 }}
                    className={cn(
                      "relative grid place-items-center w-12 h-12 rounded-full border-2 mb-4 transition-colors",
                      style.ring
                    )}
                  >
                    {e.status === "done" && <Check size={18} />}
                    {e.status === "current" && <Loader2 size={16} className="animate-spin" />}
                    {e.status === "upcoming" && <Circle size={10} className="fill-current" />}
                    {e.status === "current" && (
                      <span className="absolute inset-0 rounded-full border-2 border-amber-400 animate-[pulse-ring_1.8s_ease-out_infinite]" />
                    )}
                  </motion.button>
                  <p className="font-mono text-[10px] text-mist mb-1">{e.date}</p>
                  <p className="text-xs font-medium text-fog text-center leading-snug">{e.title}</p>

                  <motion.div
                    initial={false}
                    animate={{ height: isActive ? "auto" : 0, opacity: isActive ? 1 : 0, marginTop: isActive ? 12 : 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden w-full"
                  >
                    <div className="rounded-xl glass-strong p-3 text-[11px] text-mist leading-relaxed text-center">
                      {e.description}
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {timelineEvents.map((e, i) => (
          <motion.div
            key={e.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
            className="rounded-xl glass p-4"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[10px] text-mist">{e.date}</span>
              <span className={cn("text-[10px] px-2 py-0.5 rounded-full border capitalize", STATUS_STYLE[e.status].ring)}>
                {e.status.replace("-", " ")}
              </span>
            </div>
            <h4 className="text-sm font-medium text-fog mb-1">{e.title}</h4>
            <p className="text-xs text-mist leading-relaxed">{e.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
