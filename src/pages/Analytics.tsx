import { motion } from "framer-motion";
import {
  BarChart, Bar, PieChart, Pie, Cell, LineChart, Line,
  XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, CartesianGrid,
} from "recharts";
import { caseStatusBreakdown, evidenceTypeBreakdown, weeklyIntake, cases } from "../data/mockData";

const EVIDENCE_COLORS = ["#6366f1", "#22d3ee", "#10b981", "#f59e0b"];

const tooltipStyle = {
  contentStyle: { background: "#10131f", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, fontSize: 12 },
  labelStyle: { color: "#cbd2e1" },
};

const priorityCounts = ["low", "medium", "high", "critical"].map((p) => ({
  priority: p,
  count: cases.filter((c) => c.priority === p).length,
}));

export default function Analytics() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold text-fog">Analytics</h1>
        <p className="text-sm text-mist mt-1">Portfolio-wide trends across every active investigation.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl glass p-6">
          <h3 className="font-display text-sm font-semibold text-fog mb-4">Case Status Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={caseStatusBreakdown} dataKey="value" nameKey="name" innerRadius={0} outerRadius={90} isAnimationActive animationDuration={900}>
                  {caseStatusBreakdown.map((d) => (
                    <Cell key={d.name} fill={d.color} />
                  ))}
                </Pie>
                <Tooltip {...tooltipStyle} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12, color: "#8b93a7" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 }} className="rounded-2xl glass p-6">
          <h3 className="font-display text-sm font-semibold text-fog mb-4">Evidence by Category</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={evidenceTypeBreakdown} margin={{ left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: "#8b93a7", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#8b93a7", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip {...tooltipStyle} cursor={{ fill: "rgba(255,255,255,0.04)" }} />
                <Bar dataKey="value" radius={[6, 6, 0, 0]} isAnimationActive animationDuration={900}>
                  {evidenceTypeBreakdown.map((_, i) => (
                    <Cell key={i} fill={EVIDENCE_COLORS[i % EVIDENCE_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }} className="rounded-2xl glass p-6">
          <h3 className="font-display text-sm font-semibold text-fog mb-4">Evidence Intake Trend</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyIntake} margin={{ left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="day" tick={{ fill: "#8b93a7", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#8b93a7", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip {...tooltipStyle} />
                <Line type="monotone" dataKey="items" stroke="#a855f7" strokeWidth={2.5} dot={{ fill: "#a855f7", r: 3 }} isAnimationActive animationDuration={1000} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }} className="rounded-2xl glass p-6">
          <h3 className="font-display text-sm font-semibold text-fog mb-4">Cases by Priority</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={priorityCounts} layout="vertical" margin={{ left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" horizontal={false} />
                <XAxis type="number" tick={{ fill: "#8b93a7", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="priority" tick={{ fill: "#8b93a7", fontSize: 11 }} axisLine={false} tickLine={false} width={70} />
                <Tooltip {...tooltipStyle} cursor={{ fill: "rgba(255,255,255,0.04)" }} />
                <Bar dataKey="count" radius={[0, 6, 6, 0]} fill="#22d3ee" isAnimationActive animationDuration={900} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
