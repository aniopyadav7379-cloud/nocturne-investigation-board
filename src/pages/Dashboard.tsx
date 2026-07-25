import { motion } from "framer-motion";
import { Briefcase, FileStack, Share2, ListChecks, FileText, UserRound, Link2, ScrollText } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, AreaChart, Area, XAxis, Tooltip } from "recharts";
import StatCard from "../components/StatCard";
import { stats, recentActivity, progressBreakdown, weeklyIntake, cases } from "../data/mockData";
import type { PageKey } from "../App";

const ACTIVITY_ICON = { evidence: FileText, interview: UserRound, link: Link2, report: ScrollText };

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

export default function Dashboard({ setPage }: { setPage: (p: PageKey) => void }) {
  const priorityCase = cases[0];

  return (
    <div className="space-y-8">
      {/* Hero */}
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
        <p className="font-mono text-xs tracking-[0.3em] text-cyan-400/80 uppercase mb-3">Case Overview · #2024-0715</p>
        <h1 className="font-display text-4xl md:text-6xl font-bold leading-[1.05] text-gradient max-w-3xl">
          Every thread, in one field of view.
        </h1>
        <p className="text-mist mt-4 max-w-xl text-sm md:text-base">
          Twenty-four active investigations. A hundred and fifty-six pieces of evidence. Nocturne keeps
          the whole picture legible while you chase the details.
        </p>
        <div className="flex flex-wrap gap-3 mt-6">
          <button
            data-cursor="open"
            onClick={() => setPage("board")}
            className="relative inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-400 px-5 py-2.5 text-sm font-medium text-white shadow-[0_0_30px_rgba(99,102,241,0.4)] hover:shadow-[0_0_44px_rgba(34,211,238,0.5)] transition-shadow"
          >
            Open Evidence Board
          </button>
          <button
            data-cursor="view"
            onClick={() => setPage("cases")}
            className="rounded-xl border border-white/12 bg-white/5 px-5 py-2.5 text-sm font-medium text-fog hover:border-indigo-400/40 transition-colors"
          >
            View All Cases
          </button>
        </div>
      </motion.div>

      {/* Stat grid */}
      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Active Cases" value={stats.cases} delta="+3 this week" icon={<Briefcase size={17} />} variant="lift" accent="indigo" index={0} />
        <StatCard label="Evidence Items" value={stats.evidenceItems} delta="+18 this week" icon={<FileStack size={17} />} variant="tilt" accent="cyan" index={1} />
        <StatCard label="Connections Mapped" value={stats.connections} delta="+9 this week" icon={<Share2 size={17} />} variant="magnetic" accent="emerald" index={2} />
        <StatCard label="Open Tasks" value={stats.openTasks} icon={<ListChecks size={17} />} variant="float" accent="amber" index={3} />
      </motion.div>

      {/* Middle row: progress + activity + weekly intake */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.5 }} className="rounded-2xl glass p-6">
          <h3 className="font-display text-sm font-semibold text-fog mb-1">Investigation Progress</h3>
          <p className="text-xs text-mist mb-4">{priorityCase.code} · {priorityCase.title}</p>
          <div className="relative h-44">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={progressBreakdown} dataKey="value" innerRadius={54} outerRadius={72} paddingAngle={3} startAngle={90} endAngle={-270} isAnimationActive animationDuration={900}>
                  {progressBreakdown.map((d) => (
                    <Cell key={d.name} fill={d.color} stroke="none" />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 grid place-items-center">
              <div className="text-center">
                <p className="text-2xl font-display font-bold text-fog">68%</p>
                <p className="text-[10px] text-mist uppercase tracking-wide">Complete</p>
              </div>
            </div>
          </div>
          <div className="space-y-2 mt-2">
            {progressBreakdown.map((d) => (
              <div key={d.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-mist">
                  <span className="w-2 h-2 rounded-full" style={{ background: d.color }} />
                  {d.name}
                </span>
                <span className="font-mono text-fog">{d.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.28, duration: 0.5 }} className="rounded-2xl glass p-6">
          <h3 className="font-display text-sm font-semibold text-fog mb-4">Recent Activity</h3>
          <ul className="space-y-4">
            {recentActivity.map((a, i) => {
              const Icon = ACTIVITY_ICON[a.icon];
              return (
                <motion.li
                  key={a.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.06 }}
                  className="flex items-start gap-3"
                >
                  <span className="mt-0.5 grid place-items-center w-7 h-7 shrink-0 rounded-lg bg-white/5 border border-white/10 text-cyan-300">
                    <Icon size={13} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-fog leading-snug">{a.text}</p>
                    <p className="text-[10px] text-mist font-mono mt-0.5">{a.time}</p>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.36, duration: 0.5 }} className="rounded-2xl glass p-6">
          <h3 className="font-display text-sm font-semibold text-fog mb-1">Weekly Intake</h3>
          <p className="text-xs text-mist mb-4">Evidence items logged per day</p>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyIntake} margin={{ left: -20, right: 4, top: 8 }}>
                <defs>
                  <linearGradient id="intakeFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.45} />
                    <stop offset="100%" stopColor="#22d3ee" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" tick={{ fill: "#8b93a7", fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: "#10131f", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, fontSize: 12 }}
                  labelStyle={{ color: "#cbd2e1" }}
                />
                <Area type="monotone" dataKey="items" stroke="#22d3ee" strokeWidth={2} fill="url(#intakeFill)" isAnimationActive animationDuration={1000} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
