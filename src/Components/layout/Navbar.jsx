import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  Command,
  FileText,
  ArrowUpRight,
} from "lucide-react";
import { personal } from "../../data/personal";
import profileImg from "../../assets/surajbhan-profile.jpg";

export default function Navbar({ onOpenCommandPalette }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Projects", path: "/projects" },
    { name: "Engineering", path: "/engineering" },
    { name: "Experience", path: "/experience" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? "mx-3 sm:mx-6 mt-3 rounded-2xl bg-white/90 backdrop-blur-xl shadow-[0_8px_30px_rgba(15,23,42,0.08)] border border-slate-200/70"
            : "bg-[#FAFBFD]/85 backdrop-blur-md border-b border-slate-200/60"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Brand identity — Profile picture ONLY here, clearly visible */}
          <Link
            to="/"
            className="flex items-center gap-3.5 group"
            onClick={() => setMobileMenuOpen(false)}
          >
            <div className="w-11 h-11 rounded-full overflow-hidden ring-2 ring-sky-500/35 shadow-sm bg-slate-100 shrink-0 transition-transform duration-300 group-hover:scale-105">
              <img
                src={profileImg}
                alt={personal.name}
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="flex flex-col">
              <span className="text-sm sm:text-[15px] font-bold text-slate-900 group-hover:text-sky-700 transition-colors leading-tight">
                {personal.name}
              </span>
              <span className="text-[11px] font-mono text-slate-500 leading-tight flex items-center gap-1.5 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
                <span>Full Stack / Backend</span>
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links — Minimal underline / pill style */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-3.5 py-1.5 text-xs sm:text-[13px] font-medium transition-colors duration-200 rounded-lg ${
                  isActive(link.path)
                    ? "text-sky-700 font-semibold bg-sky-50/80"
                    : "text-slate-600 hover:text-slate-950 hover:bg-slate-100/70"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => onOpenCommandPalette(true)}
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono text-slate-500 hover:text-slate-900 bg-slate-100/80 hover:bg-slate-200/70 transition-all"
              title="Search projects & actions (Ctrl/Cmd + K)"
            >
              <Command size={13} className="text-sky-600" />
              <span className="text-[11px]">⌘K</span>
            </button>

            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-white bg-slate-900 hover:bg-sky-700 shadow-sm transition-all transform hover:-translate-y-0.5"
            >
              <FileText size={13} />
              <span>Resume</span>
              <ArrowUpRight size={12} className="opacity-80" />
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-slate-700 hover:text-slate-950 hover:bg-slate-100"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mx-3 mt-2 bg-white/95 backdrop-blur-xl border border-slate-200 rounded-2xl p-5 shadow-xl">
          <nav className="flex flex-col gap-1.5">
            <Link
              to="/"
              className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isActive("/") ? "bg-sky-50 text-sky-700 font-semibold" : "text-slate-700 hover:bg-slate-100"
              }`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive(link.path) ? "bg-sky-50 text-sky-700 font-semibold" : "text-slate-700 hover:bg-slate-100"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}

            <div className="pt-3 mt-2 border-t border-slate-200 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCommandPalette(true);
                }}
                className="flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-mono text-slate-700 bg-slate-100"
              >
                <span className="flex items-center gap-2">
                  <Command size={14} className="text-sky-600" />
                  <span>Search Portfolio</span>
                </span>
                <span className="text-[10px] text-slate-500">⌘K</span>
              </button>

              <a
                href={personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-slate-900"
                onClick={() => setMobileMenuOpen(false)}
              >
                <FileText size={14} />
                <span>View Resume (Google Drive)</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
