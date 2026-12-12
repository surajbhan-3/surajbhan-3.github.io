import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, ExternalLink, Globe, Sparkles } from "lucide-react";
import { projects } from "../../data/projects";
import { Badge } from "../ui/badge";

export default function FeaturedProjects() {
  const productionProjects = projects.filter((p) => p.categoryType === "production");

  return (
    <section className="py-24 relative bg-white border-t border-slate-200/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Editorial Section Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-16 gap-4">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-sky-700 uppercase tracking-wider">
              <Sparkles size={14} />
              <span>Selected Production Systems</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
              Featured Engineering Work
            </h2>
            <p className="text-base text-slate-600 max-w-xl">
              Architectural case studies across mobile synchronization, cloud email pipelines, real-time video streaming, and webhook automation.
            </p>
          </div>

          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-sky-700 hover:text-sky-600 transition-colors shrink-0"
          >
            <span>All Projects ({projects.length})</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Alternating Asymmetric Editorial Rows with Custom Product Showcases */}
        <div className="divide-y divide-slate-200/80 border-y border-slate-200/80">
          {productionProjects.map((project, idx) => {
            const indexLabel = String(idx + 1).padStart(2, "0");
            const accent = project.accentColor || "#0284C7";
            const reverseOrder = idx % 2 === 1;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="group py-12 sm:py-16"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Visual Showcase Frame */}
                  <div
                    className={`lg:col-span-6 ${
                      reverseOrder ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <Link
                      to={`/projects/${project.id}`}
                      className="block relative rounded-2xl overflow-hidden bg-slate-100 shadow-[0_14px_40px_rgba(15,23,42,0.08)] group-hover:shadow-[0_20px_50px_rgba(2,132,199,0.14)] transition-all duration-300"
                    >
                      {project.previewImage ? (
                        <img
                          src={project.previewImage}
                          alt={`${project.title} showcase`}
                          loading="lazy"
                          className="w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="w-full aspect-video flex items-center justify-center bg-slate-100 text-slate-400 font-mono text-xs">
                          {project.title}
                        </div>
                      )}
                      <div className="absolute top-3 left-3 flex items-center gap-2">
                        <Badge variant="outline" className="bg-white/90 backdrop-blur-sm shadow-xs">
                          <span style={{ color: accent }} className="font-bold">
                            {indexLabel}
                          </span>
                          <span>{project.role}</span>
                        </Badge>
                        {project.liveUrl && (
                          <Badge variant="emerald" className="bg-emerald-50/95 backdrop-blur-sm shadow-xs">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            <span>Live</span>
                          </Badge>
                        )}
                      </div>
                    </Link>
                  </div>

                  {/* Narrative & Architecture Highlights */}
                  <div
                    className={`lg:col-span-6 space-y-5 ${
                      reverseOrder ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="flex items-center gap-3 text-xs font-mono">
                      <span className="font-bold text-sm" style={{ color: accent }}>
                        {indexLabel}
                      </span>
                      <span className="h-3 w-[1px] bg-slate-300" />
                      <span className="text-slate-500 uppercase tracking-wider font-semibold">
                        {project.category}
                      </span>
                    </div>

                    <Link to={`/projects/${project.id}`} className="block">
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 group-hover:text-sky-700 transition-colors tracking-tight flex items-center gap-2">
                        <span>{project.title}</span>
                        <ArrowUpRight
                          size={22}
                          className="text-slate-400 group-hover:text-sky-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
                        />
                      </h3>
                    </Link>

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {project.overview}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                      {project.features.slice(0, 4).map((f, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-slate-600">
                          <span
                            className="font-bold mt-0.5 shrink-0"
                            style={{ color: accent }}
                          >
                            →
                          </span>
                          <span>
                            <strong className="text-slate-900 font-semibold">{f.title}</strong>
                          </span>
                        </div>
                      ))}
                    </div>

                    {project.businessOutcome && (
                      <div
                        className="pl-3.5 border-l-2 text-xs text-slate-700 leading-relaxed font-medium"
                        style={{ borderColor: accent }}
                      >
                        {project.businessOutcome}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.slice(0, 5).map((tech, i) => (
                          <Badge key={i} variant="secondary">
                            {tech}
                          </Badge>
                        ))}
                        {project.techStack.length > 5 && (
                          <Badge variant="outline">
                            +{project.techStack.length - 5}
                          </Badge>
                        )}
                      </div>

                      <div className="flex items-center gap-4 shrink-0">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-600 transition-colors"
                          >
                            <Globe size={13} />
                            <span>Visit Live</span>
                            <ExternalLink size={11} />
                          </a>
                        )}

                        <Link
                          to={`/projects/${project.id}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-600 transition-colors"
                        >
                          <span>Read Case Study</span>
                          <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
