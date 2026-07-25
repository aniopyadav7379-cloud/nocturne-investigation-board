import { useState } from "react";
import { motion } from "framer-motion";
import { Moon, Sun, Bell, Shield, Palette, Keyboard, Check } from "lucide-react";
import { cn } from "../lib/cn";

const ACCENTS = [
  { key: "indigo", label: "Indigo / Cyan", from: "#6366f1", to: "#22d3ee" },
  { key: "violet", label: "Violet / Emerald", from: "#a855f7", to: "#10b981" },
  { key: "amber", label: "Amber / Rose", from: "#f59e0b", to: "#ef4444" },
];

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: () => void; label: string }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      data-cursor="view"
      onClick={onChange}
      className={cn(
        "relative w-11 h-6 rounded-full border transition-colors shrink-0",
        checked ? "bg-indigo-500/40 border-indigo-400/50" : "bg-white/5 border-white/10"
      )}
    >
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 500, damping: 32 }}
        className={cn(
          "absolute top-0.5 w-5 h-5 rounded-full shadow",
          checked ? "left-[22px] bg-cyan-300" : "left-0.5 bg-mist"
        )}
      />
    </button>
  );
}

export default function Settings() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [accent, setAccent] = useState("indigo");
  const [notifs, setNotifs] = useState({ evidence: true, interviews: true, reports: false, digest: true });
  const [reducedMotion, setReducedMotion] = useState(false);
  const [twoFactor, setTwoFactor] = useState(true);

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="font-display text-2xl font-semibold text-fog">Settings</h1>
        <p className="text-sm text-mist mt-1">Manage your workspace, appearance, and notification preferences.</p>
      </div>

      {/* Profile */}
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl glass p-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 grid place-items-center font-display text-lg font-semibold text-white shrink-0">
            AK
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-fog">A. Kessler</p>
            <p className="text-xs text-mist">Lead Investigator · Financial Crimes Unit</p>
          </div>
          <button data-cursor="view" className="ml-auto rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-fog hover:border-indigo-400/40 transition-colors shrink-0">
            Edit Profile
          </button>
        </div>
      </motion.div>

      {/* Appearance */}
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="rounded-2xl glass p-6">
        <h3 className="flex items-center gap-2 font-display text-sm font-semibold text-fog mb-4">
          <Palette size={15} className="text-indigo-300" /> Appearance
        </h3>

        <div className="flex items-center justify-between py-3 border-b border-white/8">
          <div>
            <p className="text-sm text-fog">Theme</p>
            <p className="text-xs text-mist mt-0.5">Nocturne is designed for dark mode. Light mode is experimental.</p>
          </div>
          <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 p-1">
            <button
              data-cursor="view"
              onClick={() => setTheme("dark")}
              className={cn("flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs transition-colors", theme === "dark" ? "bg-white/10 text-fog" : "text-mist")}
            >
              <Moon size={13} /> Dark
            </button>
            <button
              data-cursor="view"
              onClick={() => setTheme("light")}
              className={cn("flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs transition-colors", theme === "light" ? "bg-white/10 text-fog" : "text-mist")}
            >
              <Sun size={13} /> Light
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between py-3 border-b border-white/8">
          <p className="text-sm text-fog">Accent gradient</p>
          <div className="flex items-center gap-2">
            {ACCENTS.map((a) => (
              <button
                key={a.key}
                data-cursor="view"
                aria-label={a.label}
                onClick={() => setAccent(a.key)}
                className="relative w-8 h-8 rounded-full grid place-items-center"
                style={{ background: `linear-gradient(135deg, ${a.from}, ${a.to})` }}
              >
                {accent === a.key && <Check size={13} className="text-white drop-shadow" />}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between py-3">
          <div>
            <p className="text-sm text-fog">Reduce motion</p>
            <p className="text-xs text-mist mt-0.5">Minimizes animation across the interface.</p>
          </div>
          <Toggle checked={reducedMotion} onChange={() => setReducedMotion((v) => !v)} label="Reduce motion" />
        </div>
      </motion.div>

      {/* Notifications */}
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-2xl glass p-6">
        <h3 className="flex items-center gap-2 font-display text-sm font-semibold text-fog mb-4">
          <Bell size={15} className="text-cyan-300" /> Notifications
        </h3>
        <div className="divide-y divide-white/8">
          {[
            { key: "evidence", label: "New evidence added", desc: "When a teammate uploads to a case you follow." },
            { key: "interviews", label: "Interview scheduled", desc: "Reminders 24 hours before scheduled interviews." },
            { key: "reports", label: "Report generated", desc: "When a case report is compiled for review." },
            { key: "digest", label: "Weekly digest", desc: "A summary of activity across your cases." },
          ].map((n) => (
            <div key={n.key} className="flex items-center justify-between py-3">
              <div>
                <p className="text-sm text-fog">{n.label}</p>
                <p className="text-xs text-mist mt-0.5">{n.desc}</p>
              </div>
              <Toggle
                checked={notifs[n.key as keyof typeof notifs]}
                onChange={() => setNotifs((prev) => ({ ...prev, [n.key]: !prev[n.key as keyof typeof notifs] }))}
                label={n.label}
              />
            </div>
          ))}
        </div>
      </motion.div>

      {/* Security */}
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="rounded-2xl glass p-6">
        <h3 className="flex items-center gap-2 font-display text-sm font-semibold text-fog mb-4">
          <Shield size={15} className="text-emerald-300" /> Security
        </h3>
        <div className="flex items-center justify-between py-3">
          <div>
            <p className="text-sm text-fog">Two-factor authentication</p>
            <p className="text-xs text-mist mt-0.5">Require a verification code at sign-in.</p>
          </div>
          <Toggle checked={twoFactor} onChange={() => setTwoFactor((v) => !v)} label="Two-factor authentication" />
        </div>
      </motion.div>

      {/* Shortcuts */}
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="rounded-2xl glass p-6">
        <h3 className="flex items-center gap-2 font-display text-sm font-semibold text-fog mb-4">
          <Keyboard size={15} className="text-amber-300" /> Keyboard shortcuts
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            ["Open command palette", "⌘ K"],
            ["Close dialog / deselect", "Esc"],
            ["Zoom evidence board in/out", "Scroll"],
            ["Pan evidence board", "Drag canvas"],
          ].map(([label, key]) => (
            <div key={label} className="flex items-center justify-between text-xs rounded-lg bg-white/[0.03] border border-white/8 px-3 py-2">
              <span className="text-mist">{label}</span>
              <kbd className="font-mono text-fog border border-white/10 rounded px-1.5 py-0.5">{key}</kbd>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
