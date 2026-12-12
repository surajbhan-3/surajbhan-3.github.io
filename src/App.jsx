import React, { useState, useEffect, lazy, Suspense } from "react";
import { HashRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./Components/layout/Navbar";
import Footer from "./Components/layout/Footer";
import ScrollProgress from "./Components/layout/ScrollProgress";
import CommandPalette from "./Components/layout/CommandPalette";

// Lazy-loaded route components for fast initial load
const Home = lazy(() => import("./pages/Home"));
const Projects = lazy(() => import("./pages/Projects"));
const ProjectDetails = lazy(() => import("./pages/ProjectDetails"));
const Engineering = lazy(() => import("./pages/Engineering"));
const Experience = lazy(() => import("./pages/Experience"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Scroll To Top on Route Change helper
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-sky-200 selection:text-slate-950">
        <ScrollProgress />

        <Navbar onOpenCommandPalette={() => setCommandPaletteOpen(true)} />

        <CommandPalette
          isOpen={commandPaletteOpen}
          onClose={setCommandPaletteOpen}
        />

        <main className="flex-1">
          <Suspense
            fallback={
              <div className="min-h-[70vh] flex items-center justify-center">
                <div className="w-8 h-8 rounded-full border-2 border-sky-600 border-t-transparent animate-spin" />
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:id" element={<ProjectDetails />} />
              <Route path="/engineering" element={<Engineering />} />
              <Route path="/experience" element={<Experience />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>

        <Footer />
      </div>
    </Router>
  );
}
