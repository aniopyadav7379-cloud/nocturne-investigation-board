import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorLabel = "" | "view" | "open" | "drag" | "link" | "move";

export default function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 400, damping: 32, mass: 0.4 });
  const ringY = useSpring(y, { stiffness: 400, damping: 32, mass: 0.4 });
  const [label, setLabel] = useState<CursorLabel>("");
  const [down, setDown] = useState(false);
  const [hidden, setHidden] = useState(true);
  const lastTarget = useRef<EventTarget | null>(null);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHidden(false);
      const el = (e.target as HTMLElement)?.closest?.("[data-cursor]") as HTMLElement | null;
      if (el !== lastTarget.current) {
        lastTarget.current = el;
        setLabel((el?.dataset.cursor as CursorLabel) || "");
      }
    };
    const down_ = () => setDown(true);
    const up_ = () => setDown(false);
    const leave = () => setHidden(true);

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down_);
    window.addEventListener("mouseup", up_);
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down_);
      window.removeEventListener("mouseup", up_);
      document.removeEventListener("mouseleave", leave);
    };
  }, [x, y]);

  const expanded = label !== "";

  return (
    <div className="cursor-root" aria-hidden="true">
      <motion.div
        animate={{
          width: expanded ? 64 : down ? 16 : 28,
          height: expanded ? 64 : down ? 16 : 28,
          opacity: hidden ? 0 : 1,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
        className="fixed left-0 top-0 rounded-full border flex items-center justify-center"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          borderColor: expanded ? "rgba(34,211,238,0.65)" : "rgba(165,180,252,0.55)",
          boxShadow: expanded
            ? "0 0 24px rgba(34,211,238,0.35)"
            : "0 0 14px rgba(99,102,241,0.25)",
        }}
      >
        {expanded && (
          <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-cyan-300/90">
            {label}
          </span>
        )}
      </motion.div>
      <motion.div
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: hidden ? 0 : 1, scale: down ? 1.6 : 1 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className="fixed left-0 top-0 w-1.5 h-1.5 rounded-full bg-indigo-300"
      />
    </div>
  );
}
