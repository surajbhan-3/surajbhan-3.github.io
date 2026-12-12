import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  Search,
  FolderGit2,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Globe,
  Sparkles,
  GraduationCap,
} from "lucide-react";
import { projects } from "../data/projects";
import { TabsList, TabsTrigger } from "../Components/ui/tabs";
import { Badge } from "../Components/ui/badge";
import { Input } from "../Components/ui/input";

export default function Projects() {
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProjects = projects.filter((project) => {
    const matchesTab =
      activeTab === "all" ||
      (activeTab === "production" && project.categoryType === "production") ||
      (activeTab === "masai" && project.categoryType === "masai");

    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.overview.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.techStack.some((t) =>
        t.toLowerCase().includes(searchQuery.toLowerCase())
      );

    return matchesTab && matchesSearch;
  });

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#FAFBFD]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Editorial Page Header */}
        <div className="max-w-3xl space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-sky-700 uppercase tracking-wider">
            <FolderGit2 size={14} />
            <span>Engineering Showcase</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-[-0.03em]">
            Projects & Case Studies
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Deep-dive case studies detailing actual engineering contributions, system architectures, technical trade-offs, and business outcomes.
          </p>
        </div>

        {/* shadcn Tabs & Search Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-200/80">
          <TabsList>
            <TabsTrigger active={activeTab === "all"} onClick={() => setActiveTab("all")}>
              All ({projects.length})
            </TabsTrigger>

            <TabsTrigger
              active={activeTab === "production"}
              onClick={() => setActiveTab("production")}
            >
              Production Systems (7)
            </TabsTrigger>

            <TabsTrigger active={activeTab === "masai"} onClick={() => setActiveTab("masai")}>
              <GraduationCap size={13} />
              <span>Masai School Projects (2022–2023)</span>
            </TabsTrigger>
          </TabsList>

          <div className="relative min-w-[260px]">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <Input
              placeholder="Search by tech or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="rounded-full pl-10 text-xs font-mono bg-white"
            />
          </div>
        </div>

        {/* Informational Banner for Masai School filter */}
        {activeTab === "masai" && (
          <div className="mb-10 pl-4 border-l-2 border-emerald-500 text-xs font-mono text-emerald-900 flex items-start gap-2.5 py-1">
            <GraduationCap size={16} className="shrink-0 mt-0.5 text-emerald-700" />
            <div>
              <strong className="text-slate-900 block font-sans text-sm">
                Masai School Engineering Foundation (2022–2023)
              </strong>
              <span className="text-slate-600 font-sans">
                These full-stack applications, clones, and data visualizations were built during 1,200+ hours of full-time training at Masai School before transitioning to production enterprise software.
              </span>
            </div>
          </div>
        )}

        {/* Flowing Editorial Rows with Preview Imagery */}
        <div className="divide-y divide-slate-200/80">
          {filteredProjects.map((project, idx) => {
            const accent = project.accentColor || "#0284C7";
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.3 }}
                className="group py-8 sm:py-10 transition-all hover:bg-white/90 -mx-4 px-4 sm:-mx-6 sm:px-6 rounded-2xl"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                  {/* Preview Thumbnail */}
                  <div className="lg:col-span-4">
                    <Link
                      to={`/projects/${project.id}`}
                      className="block rounded-xl overflow-hidden bg-slate-100 shadow-sm group-hover:shadow-md transition-all aspect-video"
                    >
                      {project.previewImage ? (
                        <img
                          src={project.previewImage}
                          alt={project.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-sky-50 px-4 text-center">
                          <span className="text-[11px] font-mono text-slate-500 uppercase">
                            {project.category}
                          </span>
                          <span className="text-sm font-bold text-slate-800 mt-1">
                            {project.title}
                          </span>
                        </div>
                      )}
                    </Link>
                  </div>

                  {/* Narrative & Tech Stack */}
                  <div className="lg:col-span-8 space-y-3.5">
                    <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-mono">
                      <span className="font-bold" style={{ color: accent }}>
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <Badge
                        variant={project.categoryType === "production" ? "sky" : "emerald"}
                      >
                        {project.categoryType === "masai"
                          ? "Masai School (2022-23)"
                          : project.category}
                      </Badge>
                      {project.featured && (
                        <Badge variant="amber">
                          <Sparkles size={11} /> Featured
                        </Badge>
                      )}
                      <span className="text-slate-500">
                        Role: <strong className="text-slate-800">{project.role}</strong>
                      </span>
                    </div>

                    <Link to={`/projects/${project.id}`} className="block">
                      <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 group-hover:text-sky-700 transition-colors tracking-tight flex items-center gap-1.5">
                        <span>{project.title}</span>
                        <ArrowUpRight
                          size={18}
                          className="text-slate-400 group-hover:text-sky-600 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </h3>
                    </Link>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {project.overview}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.slice(0, 6).map((tech, i) => (
                          <Badge key={i} variant="secondary">
                            {tech}
                          </Badge>
                        ))}
                        {project.techStack.length > 6 && (
                          <Badge variant="outline">
                            +{project.techStack.length - 6}
                          </Badge>
                        )}
                      </div>

                      {project.categoryType === "production" ? (
                        <div className="flex items-center gap-4 shrink-0">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-600 transition-colors"
                            >
                              <Globe size={12} />
                              <span>Live Site</span>
                              <ExternalLink size={11} />
                            </a>
                          )}
                          <Link
                            to={`/projects/${project.id}`}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-600 transition-colors"
                          >
                            <span>Read Full Case Study</span>
                            <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                          </Link>
                        </div>
                      ) : (
                        <div className="flex items-center gap-4 text-xs font-mono shrink-0">
                          {project.frontendLink && (
                            <a
                              href={project.frontendLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-slate-600 hover:text-slate-950 flex items-center gap-1"
                            >
                              <span>Live</span>
                              <ExternalLink size={11} />
                            </a>
                          )}
                          {project.backendLink && (
                            <a
                              href={project.backendLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-slate-600 hover:text-slate-950 flex items-center gap-1"
                            >
                              <span>Code</span>
                              <ExternalLink size={11} />
                            </a>
                          )}
                          <Link
                            to={`/projects/${project.id}`}
                            className="text-emerald-700 font-semibold hover:underline"
                          >
                            Details &rarr;
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
