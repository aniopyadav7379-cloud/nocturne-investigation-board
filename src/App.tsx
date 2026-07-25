import { lazy, Suspense, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Background from "./components/Background";
import CustomCursor from "./components/CustomCursor";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import CommandPalette from "./components/CommandPalette";
import MobileNav from "./components/MobileNav";
import PageSkeleton from "./components/PageSkeleton";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const Cases = lazy(() => import("./pages/Cases"));
const EvidenceBoard = lazy(() => import("./pages/EvidenceBoard"));
const Graph = lazy(() => import("./pages/Graph"));
const Timeline = lazy(() => import("./pages/Timeline"));
const Analytics = lazy(() => import("./pages/Analytics"));
const Settings = lazy(() => import("./pages/Settings"));

export type PageKey = "dashboard" | "cases" | "board" | "graph" | "timeline" | "analytics" | "settings";

export default function App() {
  const [page, setPage] = useState<PageKey>("dashboard");
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="min-h-screen">
      <Background />
      <CustomCursor />
      <Sidebar page={page} setPage={setPage} />
      <Topbar page={page} setPage={setPage} onOpenPalette={() => setPaletteOpen(true)} />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} onNavigate={setPage} />

      <main className="px-4 md:pl-24 md:pr-6 pb-28 md:pb-10 pt-6 max-w-[1600px] mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <Suspense fallback={<PageSkeleton />}>
              {page === "dashboard" && <Dashboard setPage={setPage} />}
              {page === "cases" && <Cases />}
              {page === "board" && <EvidenceBoard />}
              {page === "graph" && <Graph />}
              {page === "timeline" && <Timeline />}
              {page === "analytics" && <Analytics />}
              {page === "settings" && <Settings />}
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>

      <MobileNav page={page} setPage={setPage} />
    </div>
  );
}
