import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  FolderGit2,
  Briefcase,
  Cpu,
  User,
  Mail,
  Home,
  ExternalLink,
  Copy,
  Check,
  X,
  FileText,
} from "lucide-react";
import { projects } from "../../data/projects";
import { personal } from "../../data/personal";
import { Dialog } from "../ui/dialog";
import { Badge } from "../ui/badge";

export default function CommandPalette({ isOpen, onClose }) {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        onClose(!isOpen);
      }
      if (e.key === "Escape" && isOpen) {
        onClose(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const filteredProjects = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase()) ||
      p.techStack.some((t) => t.toLowerCase().includes(query.toLowerCase()))
  );

  const navigationItems = [
    { name: "Home", path: "/", icon: <Home size={16} /> },
    { name: "All Projects", path: "/projects", icon: <FolderGit2 size={16} /> },
    { name: "Engineering & Architecture", path: "/engineering", icon: <Cpu size={16} /> },
    { name: "Experience Timeline", path: "/experience", icon: <Briefcase size={16} /> },
    { name: "About Suraj", path: "/about", icon: <User size={16} /> },
    { name: "Get in Touch", path: "/contact", icon: <Mail size={16} /> },
  ].filter((item) => item.name.toLowerCase().includes(query.toLowerCase()));

  const handleSelect = (path) => {
    navigate(path);
    onClose(false);
    setQuery("");
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Dialog open={isOpen} onClose={onClose}>
      {/* Search Input Bar */}
      <div className="flex items-center px-4 py-3.5 border-b border-slate-200 gap-3 bg-slate-50">
        <Search size={18} className="text-sky-600 shrink-0" />
        <input
          type="text"
          className="w-full bg-transparent text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none"
          placeholder="Type a command, project, technology, or page..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus
        />
        <button
          onClick={() => onClose(false)}
          className="text-slate-500 hover:text-slate-900 p-1 rounded-md transition-colors cursor-pointer"
          aria-label="Close search"
        >
          <X size={16} />
        </button>
      </div>

      {/* Results List */}
      <div className="overflow-y-auto p-3 space-y-4 text-xs font-mono">
        {/* Direct Actions */}
        <div>
          <span className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold px-2">
            Quick Actions
          </span>
          <div className="mt-1 space-y-1">
            <button
              onClick={copyEmail}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors text-left cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <Mail size={15} className="text-sky-600" />
                <span>Copy Email: {personal.email}</span>
              </span>
              {copied ? (
                <span className="text-emerald-600 flex items-center gap-1 text-[11px] font-semibold">
                  <Check size={13} /> Copied
                </span>
              ) : (
                <Copy size={13} className="text-slate-400" />
              )}
            </button>

            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            >
              <span className="flex items-center gap-2">
                <FileText size={15} className="text-amber-600" />
                <span>View Verified Resume (Google Drive)</span>
              </span>
              <ExternalLink size={13} className="text-slate-400" />
            </a>
          </div>
        </div>

        {/* Navigation Pages */}
        {navigationItems.length > 0 && (
          <div>
            <span className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold px-2">
              Navigation
            </span>
            <div className="mt-1 space-y-1">
              {navigationItems.map((item) => (
                <button
                  key={item.path}
                  onClick={() => handleSelect(item.path)}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors text-left cursor-pointer"
                >
                  <span className="text-slate-500">{item.icon}</span>
                  <span className="font-sans text-sm font-medium">{item.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {filteredProjects.length > 0 && (
          <div>
            <span className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold px-2">
              Project Case Studies ({filteredProjects.length})
            </span>
            <div className="mt-1 space-y-1">
              {filteredProjects.map((project) => (
                <button
                  key={project.id}
                  onClick={() => handleSelect(`/projects/${project.id}`)}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors text-left group cursor-pointer"
                >
                  <div className="flex flex-col gap-0.5">
                    <span className="font-sans text-sm font-semibold text-slate-800 group-hover:text-sky-700">
                      {project.title}
                    </span>
                    <span className="text-[11px] text-slate-500 font-sans">
                      {project.category}
                    </span>
                  </div>
                  <Badge variant="secondary">{project.role}</Badge>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer info */}
      <div className="px-4 py-2.5 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-[11px] text-slate-500 font-mono">
        <span>Tip: Press ESC to close</span>
        <span>Suraj Bhan Singh Portfolio</span>
      </div>
    </Dialog>
  );
}
