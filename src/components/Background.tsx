import { useEffect, useRef } from "react";

export default function Background() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let cx = tx;
    let cy = ty;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    window.addEventListener("mousemove", onMove);

    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${cx - 300}px, ${cy - 300}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div className="aurora-bg" />
      <div className="grid-overlay" />
      <div className="noise-overlay" />
      <div
        ref={glowRef}
        className="fixed top-0 left-0 -z-10 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(99,102,241,0.10) 0%, rgba(34,211,238,0.05) 40%, transparent 70%)",
          willChange: "transform",
        }}
      />
      {/* floating blurred orbs */}
      <div className="fixed -z-10 top-[8%] left-[6%] w-72 h-72 rounded-full bg-indigo-500/10 blur-[90px] animate-[float_12s_ease-in-out_infinite]" />
      <div className="fixed -z-10 bottom-[10%] right-[8%] w-96 h-96 rounded-full bg-cyan-500/10 blur-[100px] animate-[float_16s_ease-in-out_infinite_reverse]" />
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-24px) translateX(14px); }
        }
      `}</style>
    </>
  );
}
