import { useCallback, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { User, MapPin, FileText, Image as ImageIcon, StickyNote, Video, ZoomIn, ZoomOut, Maximize, Link2, MousePointer2, X, ArrowRight } from "lucide-react";
import { evidenceNodes as initialNodes, evidenceLinks as initialLinks, type EvidenceNode, type EvidenceType } from "../data/mockData";
import { cn } from "../lib/cn";

const TYPE_META: Record<EvidenceType, { icon: typeof User; color: string; ring: string }> = {
  person: { icon: User, color: "text-indigo-300", ring: "border-indigo-400/40" },
  location: { icon: MapPin, color: "text-emerald-300", ring: "border-emerald-400/40" },
  document: { icon: FileText, color: "text-cyan-300", ring: "border-cyan-400/40" },
  image: { icon: ImageIcon, color: "text-amber-300", ring: "border-amber-400/40" },
  note: { icon: StickyNote, color: "text-fuchsia-300", ring: "border-fuchsia-400/40" },
  video: { icon: Video, color: "text-red-300", ring: "border-red-400/40" },
};

export default function EvidenceBoard() {
  const [nodes, setNodes] = useState<EvidenceNode[]>(initialNodes);
  const [links, setLinks] = useState(initialLinks);
  const [scale, setScale] = useState(0.9);
  const [pan, setPan] = useState({ x: 40, y: 20 });
  const [linkMode, setLinkMode] = useState(false);
  const [linkFrom, setLinkFrom] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const panning = useRef<{ startX: number; startY: number; ox: number; oy: number } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const clampScale = (s: number) => Math.min(1.8, Math.max(0.4, s));

  const onWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    setScale((s) => clampScale(s - e.deltaY * 0.0012));
  }, []);

  const onCanvasMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("[data-node]")) return;
    panning.current = { startX: e.clientX, startY: e.clientY, ox: pan.x, oy: pan.y };
  };
  const onCanvasClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("[data-node]")) return;
    setSelected(null);
  };
  const onCanvasMouseMove = (e: React.MouseEvent) => {
    if (!panning.current) return;
    const dx = e.clientX - panning.current.startX;
    const dy = e.clientY - panning.current.startY;
    setPan({ x: panning.current.ox + dx, y: panning.current.oy + dy });
  };
  const stopPan = () => (panning.current = null);

  const updateNodePos = (id: string, dx: number, dy: number) => {
    setNodes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, x: n.x + dx / scale, y: n.y + dy / scale } : n))
    );
  };

  const handleNodeClick = (id: string) => {
    if (!linkMode) {
      setSelected((s) => (s === id ? null : id));
      return;
    }
    if (!linkFrom) {
      setLinkFrom(id);
      return;
    }
    if (linkFrom !== id) {
      setLinks((prev) => [...prev, { id: `l-${Date.now()}`, from: linkFrom, to: id, label: "linked" }]);
    }
    setLinkFrom(null);
  };

  const nodeById = useMemo(() => Object.fromEntries(nodes.map((n) => [n.id, n])), [nodes]);

  const selectedNode = selected ? nodeById[selected] : null;
  const selectedConnections = useMemo(() => {
    if (!selected) return [];
    return links
      .filter((l) => l.from === selected || l.to === selected)
      .map((l) => {
        const otherId = l.from === selected ? l.to : l.from;
        return { link: l, node: nodeById[otherId] };
      })
      .filter((c) => c.node);
  }, [selected, links, nodeById]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="font-display text-2xl font-semibold text-fog">Evidence Board</h1>
          <p className="text-sm text-mist mt-1">Pan the canvas, drag evidence, and link related items.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            data-cursor="link"
            onClick={() => {
              setLinkMode((v) => !v);
              setLinkFrom(null);
            }}
            className={cn(
              "flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition-colors",
              linkMode ? "border-cyan-400/50 bg-cyan-400/10 text-cyan-300" : "border-white/10 bg-white/5 text-mist hover:text-fog"
            )}
          >
            {linkMode ? <Link2 size={14} /> : <MousePointer2 size={14} />}
            {linkMode ? "Linking mode" : "Select mode"}
          </button>
          <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 p-1">
            <button data-cursor="view" onClick={() => setScale((s) => clampScale(s - 0.15))} className="grid place-items-center w-7 h-7 rounded-lg text-mist hover:text-fog">
              <ZoomOut size={14} />
            </button>
            <span className="font-mono text-[11px] text-mist w-10 text-center">{Math.round(scale * 100)}%</span>
            <button data-cursor="view" onClick={() => setScale((s) => clampScale(s + 0.15))} className="grid place-items-center w-7 h-7 rounded-lg text-mist hover:text-fog">
              <ZoomIn size={14} />
            </button>
            <button
              data-cursor="view"
              onClick={() => {
                setScale(0.9);
                setPan({ x: 40, y: 20 });
              }}
              className="grid place-items-center w-7 h-7 rounded-lg text-mist hover:text-fog"
            >
              <Maximize size={13} />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={containerRef}
        onWheel={onWheel}
        onMouseDown={onCanvasMouseDown}
        onMouseMove={onCanvasMouseMove}
        onMouseUp={stopPan}
        onMouseLeave={stopPan}
        onClick={onCanvasClick}
        className="relative h-[640px] rounded-2xl glass overflow-hidden select-none"
        style={{
          cursor: panning.current ? "grabbing" : "grab",
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)",
          backgroundSize: `${28 * scale}px ${28 * scale}px`,
          backgroundPosition: `${pan.x}px ${pan.y}px`,
        }}
      >
        <div
          className="absolute top-0 left-0 origin-top-left"
          style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})` }}
        >
          <svg width={1100} height={640} className="absolute top-0 left-0 overflow-visible pointer-events-none">
            {links.map((l) => {
              const a = nodeById[l.from];
              const b = nodeById[l.to];
              if (!a || !b) return null;
              const ax = a.x + 78, ay = a.y + 34, bx = b.x + 78, by = b.y + 34;
              const mx = (ax + bx) / 2, my = (ay + by) / 2;
              return (
                <g key={l.id}>
                  <line x1={ax} y1={ay} x2={bx} y2={by} stroke="url(#linkGrad)" strokeWidth={1.5} className="dash-flow" />
                  <circle cx={mx} cy={my} r={2.5} fill="#22d3ee" />
                  {l.label && (
                    <text x={mx} y={my - 8} textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#8b93a7">
                      {l.label}
                    </text>
                  )}
                </g>
              );
            })}
            <defs>
              <linearGradient id="linkGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#22d3ee" />
              </linearGradient>
            </defs>
          </svg>

          {nodes.map((n) => {
            const meta = TYPE_META[n.type];
            const Icon = meta.icon;
            const isSelected = selected === n.id || linkFrom === n.id;
            return (
              <motion.div
                key={n.id}
                data-node
                data-cursor={linkMode ? "link" : "drag"}
                drag
                dragMomentum={false}
                onDrag={(_, info) => updateNodePos(n.id, info.delta.x, info.delta.y)}
                onClick={() => handleNodeClick(n.id)}
                whileHover={{ scale: 1.03 }}
                whileDrag={{ scale: 1.06, zIndex: 50 }}
                style={{ position: "absolute", left: n.x, top: n.y, width: 156 }}
                className={cn(
                  "cursor-grab active:cursor-grabbing rounded-xl glass-strong p-3 border transition-shadow",
                  isSelected ? `${meta.ring} shadow-[0_0_24px_rgba(34,211,238,0.35)]` : "border-white/10"
                )}
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <span className={cn("grid place-items-center w-7 h-7 rounded-lg bg-white/5 border border-white/10", meta.color)}>
                    <Icon size={13} />
                  </span>
                  <span className="text-[9px] font-mono uppercase tracking-wide text-mist">{n.type}</span>
                </div>
                <p className="text-xs font-medium text-fog leading-snug truncate">{n.title}</p>
                <p className="text-[10px] text-mist truncate mt-0.5">{n.subtitle}</p>
                {n.meta && <p className="text-[9px] text-mist/70 font-mono mt-1.5 truncate">{n.meta}</p>}
              </motion.div>
            );
          })}
        </div>

        <div className="absolute bottom-3 left-3 text-[10px] font-mono text-mist/70 pointer-events-none">
          Scroll to zoom · Drag canvas to pan · Drag cards to reposition
        </div>

        <AnimatePresence>
          {selectedNode && !linkMode && (
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 24 }}
              transition={{ type: "spring", stiffness: 340, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              onMouseDown={(e) => e.stopPropagation()}
              className="absolute top-3 right-3 bottom-3 w-72 rounded-xl glass-strong p-4 overflow-y-auto"
            >
              <div className="flex items-start justify-between mb-3">
                <span
                  className={cn(
                    "grid place-items-center w-9 h-9 rounded-lg bg-white/5 border border-white/10",
                    TYPE_META[selectedNode.type].color
                  )}
                >
                  {(() => {
                    const Icon = TYPE_META[selectedNode.type].icon;
                    return <Icon size={16} />;
                  })()}
                </span>
                <button data-cursor="view" onClick={() => setSelected(null)} className="text-mist hover:text-fog">
                  <X size={16} />
                </button>
              </div>
              <p className="text-[10px] font-mono uppercase tracking-wide text-mist mb-1">{selectedNode.type}</p>
              <h4 className="text-sm font-semibold text-fog leading-snug mb-1">{selectedNode.title}</h4>
              <p className="text-xs text-mist mb-3">{selectedNode.subtitle}</p>
              {selectedNode.meta && (
                <div className="rounded-lg bg-white/[0.03] border border-white/8 px-3 py-2 mb-4">
                  <p className="text-[10px] font-mono text-mist/80">{selectedNode.meta}</p>
                </div>
              )}
              <p className="text-[10px] font-mono uppercase tracking-wide text-mist mb-2">
                Connections ({selectedConnections.length})
              </p>
              <div className="space-y-2">
                {selectedConnections.map(({ link, node }) => {
                  const meta = TYPE_META[node!.type];
                  const Icon = meta.icon;
                  return (
                    <button
                      key={link.id}
                      data-cursor="view"
                      onClick={() => setSelected(node!.id)}
                      className="w-full flex items-center gap-2 rounded-lg px-2 py-2 hover:bg-white/[0.06] transition-colors text-left"
                    >
                      <span className={cn("grid place-items-center w-7 h-7 rounded-lg bg-white/5 border border-white/10 shrink-0", meta.color)}>
                        <Icon size={12} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs text-fog truncate">{node!.title}</span>
                        <span className="block text-[10px] text-mist truncate">{link.label}</span>
                      </span>
                      <ArrowRight size={12} className="text-mist shrink-0" />
                    </button>
                  );
                })}
                {selectedConnections.length === 0 && (
                  <p className="text-[11px] text-mist/70">No connections yet. Switch to linking mode to connect this item.</p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
