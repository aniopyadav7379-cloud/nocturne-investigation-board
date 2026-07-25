import { useEffect, useMemo, useRef, useState } from "react";
import { User, MapPin, FileText, Image as ImageIcon, StickyNote, Video, ZoomIn, ZoomOut } from "lucide-react";
import { evidenceNodes, evidenceLinks } from "../data/mockData";

const TYPE_META: Record<string, { icon: typeof User; color: string; glow: string }> = {
  person: { icon: User, color: "#a5b4fc", glow: "rgba(165,180,252,0.55)" },
  location: { icon: MapPin, color: "#6ee7b7", glow: "rgba(110,231,183,0.55)" },
  document: { icon: FileText, color: "#67e8f9", glow: "rgba(103,232,249,0.55)" },
  image: { icon: ImageIcon, color: "#fcd34d", glow: "rgba(252,211,77,0.55)" },
  note: { icon: StickyNote, color: "#f0abfc", glow: "rgba(240,171,252,0.55)" },
  video: { icon: Video, color: "#fca5a5", glow: "rgba(252,165,165,0.55)" },
};

interface SimNode {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  type: string;
  title: string;
}

const W = 900, H = 560;

export default function Graph() {
  const [nodes, setNodes] = useState<SimNode[]>(() =>
    evidenceNodes.map((n, i) => {
      const angle = (i / evidenceNodes.length) * Math.PI * 2;
      return { id: n.id, type: n.type, title: n.title, x: W / 2 + Math.cos(angle) * 220, y: H / 2 + Math.sin(angle) * 180, vx: 0, vy: 0 };
    })
  );
  const [scale, setScale] = useState(1);
  const [hovered, setHovered] = useState<string | null>(null);
  const dragging = useRef<string | null>(null);
  const raf = useRef(0);

  const linkedSet = useMemo(() => {
    if (!hovered) return null;
    const s = new Set<string>([hovered]);
    evidenceLinks.forEach((l) => {
      if (l.from === hovered) s.add(l.to);
      if (l.to === hovered) s.add(l.from);
    });
    return s;
  }, [hovered]);

  useEffect(() => {
    const tick = () => {
      setNodes((prev) => {
        const next = prev.map((n) => ({ ...n }));
        // repulsion
        for (let i = 0; i < next.length; i++) {
          for (let j = i + 1; j < next.length; j++) {
            const a = next[i], b = next[j];
            let dx = a.x - b.x, dy = a.y - b.y;
            let dist2 = dx * dx + dy * dy || 0.01;
            let dist = Math.sqrt(dist2);
            const min = 130;
            if (dist < min) {
              const force = (min - dist) / dist * 0.02;
              dx *= force; dy *= force;
              if (dragging.current !== a.id) { a.vx += dx; a.vy += dy; }
              if (dragging.current !== b.id) { b.vx -= dx; b.vy -= dy; }
            }
          }
        }
        // attraction along links
        evidenceLinks.forEach((l) => {
          const a = next.find((n) => n.id === l.from);
          const b = next.find((n) => n.id === l.to);
          if (!a || !b) return;
          const dx = b.x - a.x, dy = b.y - a.y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          const target = 190;
          const force = (dist - target) * 0.0018;
          const fx = (dx / dist) * force, fy = (dy / dist) * force;
          if (dragging.current !== a.id) { a.vx += fx; a.vy += fy; }
          if (dragging.current !== b.id) { b.vx -= fx; b.vy -= fy; }
        });
        // centering
        next.forEach((n) => {
          if (dragging.current === n.id) return;
          n.vx += (W / 2 - n.x) * 0.0006;
          n.vy += (H / 2 - n.y) * 0.0006;
          n.vx *= 0.9;
          n.vy *= 0.9;
          n.x += n.vx;
          n.y += n.vy;
          n.x = Math.max(50, Math.min(W - 50, n.x));
          n.y = Math.max(40, Math.min(H - 40, n.y));
        });
        return next;
      });
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, []);

  const nodeById = useMemo(() => Object.fromEntries(nodes.map((n) => [n.id, n])), [nodes]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="font-display text-2xl font-semibold text-fog">Relationship Graph</h1>
          <p className="text-sm text-mist mt-1">A live force simulation. Drag nodes, hover to trace connections.</p>
        </div>
        <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 p-1">
          <button data-cursor="view" onClick={() => setScale((s) => Math.max(0.6, s - 0.15))} className="grid place-items-center w-7 h-7 rounded-lg text-mist hover:text-fog">
            <ZoomOut size={14} />
          </button>
          <span className="font-mono text-[11px] text-mist w-10 text-center">{Math.round(scale * 100)}%</span>
          <button data-cursor="view" onClick={() => setScale((s) => Math.min(1.6, s + 0.15))} className="grid place-items-center w-7 h-7 rounded-lg text-mist hover:text-fog">
            <ZoomIn size={14} />
          </button>
        </div>
      </div>

      <div className="relative h-[600px] rounded-2xl glass overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
          <div style={{ transform: `scale(${scale})`, transition: "transform 0.25s ease" }}>
            <svg width={W} height={H} className="overflow-visible">
              <defs>
                <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </radialGradient>
              </defs>
              {evidenceLinks.map((l) => {
                const a = nodeById[l.from], b = nodeById[l.to];
                if (!a || !b) return null;
                const dim = hovered && !(linkedSet?.has(l.from) && linkedSet?.has(l.to));
                return (
                  <line
                    key={l.id}
                    x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                    stroke={dim ? "rgba(148,163,184,0.12)" : "rgba(99,102,241,0.55)"}
                    strokeWidth={dim ? 1 : 1.6}
                    className={dim ? "" : "dash-flow"}
                  />
                );
              })}
              {nodes.map((n) => {
                const meta = TYPE_META[n.type];
                const dim = hovered && !linkedSet?.has(n.id);
                return (
                  <g
                    key={n.id}
                    transform={`translate(${n.x},${n.y})`}
                    onMouseEnter={() => setHovered(n.id)}
                    onMouseLeave={() => setHovered(null)}
                    onMouseDown={() => (dragging.current = n.id)}
                    onMouseUp={() => (dragging.current = null)}
                    data-cursor="drag"
                    style={{ cursor: "grab", opacity: dim ? 0.3 : 1, transition: "opacity 0.25s ease" }}
                  >
                    <circle r={26} fill="url(#nodeGlow)" opacity={0.12} />
                    <circle r={16} fill="#12151f" stroke={meta.color} strokeWidth={1.6} />
                    <circle r={16} fill="none" stroke={meta.color} strokeWidth={1} opacity={0.5}>
                      <animate attributeName="r" values="16;24;16" dur="2.6s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.5;0;0.5" dur="2.6s" repeatCount="indefinite" />
                    </circle>
                    <text textAnchor="middle" dy={4} fontSize="11" fill={meta.color} fontFamily="Inter, sans-serif">
                      {n.title[0]}
                    </text>
                    <text textAnchor="middle" dy={34} fontSize="9.5" fill="#cbd2e1" fontFamily="Inter, sans-serif">
                      {n.title.length > 16 ? n.title.slice(0, 15) + "…" : n.title}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
        <div className="absolute bottom-3 left-3 text-[10px] font-mono text-mist/70 pointer-events-none">
          Physics simulation running · hover a node to trace its links
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        {Object.entries(TYPE_META).map(([type, meta]) => (
          <span key={type} className="flex items-center gap-1.5 text-[11px] text-mist capitalize">
            <span className="w-2 h-2 rounded-full" style={{ background: meta.color }} />
            {type}
          </span>
        ))}
      </div>
    </div>
  );
}
