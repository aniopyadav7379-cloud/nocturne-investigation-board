import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "../lib/cn";

export type CardVariant = "lift" | "tilt" | "magnetic" | "float";

export default function StatCard({
  label,
  value,
  delta,
  icon,
  variant = "lift",
  accent = "indigo",
  index = 0,
}: {
  label: string;
  value: string | number;
  delta?: string;
  icon: ReactNode;
  variant?: CardVariant;
  accent?: "indigo" | "cyan" | "emerald" | "amber";
  index?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-40, 40], [8, -8]), { stiffness: 300, damping: 22 });
  const ry = useSpring(useTransform(mx, [-40, 40], [-8, 8]), { stiffness: 300, damping: 22 });
  const tx = useSpring(useTransform(mx, [-40, 40], [-6, 6]), { stiffness: 250, damping: 20 });
  const ty = useSpring(useTransform(my, [-40, 40], [-6, 6]), { stiffness: 250, damping: 20 });

  const accentMap: Record<string, string> = {
    indigo: "from-indigo-500/25 to-indigo-500/0 text-indigo-300 shadow-indigo-500/30",
    cyan: "from-cyan-500/25 to-cyan-500/0 text-cyan-300 shadow-cyan-500/30",
    emerald: "from-emerald-500/25 to-emerald-500/0 text-emerald-300 shadow-emerald-500/30",
    amber: "from-amber-500/25 to-amber-500/0 text-amber-300 shadow-amber-500/30",
  };

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mx.set(e.clientX - rect.left - rect.width / 2);
    my.set(e.clientY - rect.top - rect.height / 2);
  };
  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const motionProps =
    variant === "tilt"
      ? { style: { rotateX: rx, rotateY: ry, transformPerspective: 800 } }
      : variant === "magnetic"
      ? { style: { x: tx, y: ty } }
      : {};

  return (
    <motion.div
      ref={ref}
      data-cursor="view"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      initial={{ opacity: 0, y: 24 }}
      animate={{
        opacity: 1,
        y: variant === "float" ? [0, -6, 0] : 0,
      }}
      transition={
        variant === "float"
          ? { opacity: { delay: index * 0.08, duration: 0.5 }, y: { duration: 4.5 + index, repeat: Infinity, ease: "easeInOut" } }
          : { delay: index * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }
      }
      whileHover={
        variant === "lift"
          ? { y: -8, boxShadow: "0 24px 48px -12px rgba(0,0,0,0.5)" }
          : undefined
      }
      {...motionProps}
      className="relative rounded-2xl glass p-5 overflow-hidden group"
    >
      <div
        className={cn(
          "pointer-events-none absolute -inset-16 bg-gradient-radial opacity-0 group-hover:opacity-100 transition-opacity duration-500",
        )}
        style={{
          background: "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.06), transparent 60%)",
        }}
      />
      <div className="flex items-center justify-between mb-4">
        <span
          className={cn(
            "grid place-items-center w-10 h-10 rounded-xl bg-gradient-to-br border border-white/10 shadow-lg",
            accentMap[accent]
          )}
        >
          {icon}
        </span>
        {delta && (
          <span className="text-[11px] font-mono text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 rounded-full px-2 py-0.5">
            {delta}
          </span>
        )}
      </div>
      <p className="text-3xl font-display font-semibold text-fog tabular-nums">{value}</p>
      <p className="text-xs text-mist mt-1">{label}</p>
    </motion.div>
  );
}
