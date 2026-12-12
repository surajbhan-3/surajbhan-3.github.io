import React, { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
  CheckCircle2,
  Layers,
  Cpu,
  TrendingUp,
  Sparkles,
  Terminal,
  Globe,
} from "lucide-react";
import { projects } from "../data/projects";
import ArchitectureDiagram from "../Components/projects/ArchitectureDiagram";
import { Badge } from "../Components/ui/badge";
import { buttonVariants } from "../Components/ui/button";

export default function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const project = projects.find((p) => p.id === id || p.slug === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="pt-36 pb-20 max-w-4xl mx-auto px-4 text-center space-y-4">
        <h1 className="text-2xl font-bold text-slate-900">Project Case Study Not Found</h1>
        <p className="text-sm text-slate-600">
          The requested project does not exist or has been relocated.
        </p>
        <Link to="/projects" className={buttonVariants({ variant: "default", size: "sm" })}>
          <ArrowLeft size={14} />
          <span>Back to All Projects</span>
        </Link>
      </div>
    );
  }

  const relatedProjects = projects
    .filter((p) => p.id !== project.id && p.categoryType === project.categoryType)
    .slice(0, 2);

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#FAFBFD]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Back Link */}
        <div className="mb-8">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-xs font-mono text-slate-500 hover:text-slate-950 transition-colors cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>Back to projects</span>
          </button>
        </div>

        {/* Project Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-6 pb-12 border-b border-slate-200/80"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant="sky" className="uppercase tracking-wider font-semibold">
              {project.category}
            </Badge>
            <Badge variant="outline">
              Role: <strong className="text-slate-900 ml-1">{project.role}</strong>
            </Badge>
            {project.featured && (
              <Badge variant="amber">
                <Sparkles size={12} />
                <span>Featured System</span>
              </Badge>
            )}
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-[-0.03em] leading-tight">
            {project.title}
          </h1>

          <p className="text-base sm:text-xl text-slate-600 leading-relaxed font-normal max-w-3xl">
            {project.overview}
          </p>

          {(project.liveUrl || project.frontendLink || project.backendLink) && (
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ variant: "default" })}
                >
                  <Globe size={14} />
                  <span>Visit Live Platform</span>
                  <ExternalLink size={12} className="opacity-80" />
                </a>
              )}

              {project.frontendLink && (
                <a
                  href={project.frontendLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ variant: "outline" })}
                >
                  <span>Live Demo</span>
                  <ExternalLink size={12} />
                </a>
              )}

              {project.backendLink && (
                <a
                  href={project.backendLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ variant: "outline" })}
                >
                  <Github size={13} />
                  <span>Source Code</span>
                  <ExternalLink size={12} />
                </a>
              )}
            </div>
          )}
        </motion.div>

        {/* Product Showcase Stage Image */}
        {project.previewImage && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="py-10 border-b border-slate-200/80 space-y-3"
          >
            <div className="rounded-3xl overflow-hidden bg-slate-100 shadow-[0_20px_55px_rgba(15,23,42,0.09)] relative group">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                  title={`Open ${project.liveUrl}`}
                >
                  <img
                    src={project.previewImage}
                    alt={`${project.title} interface preview`}
                    className="w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-xs font-mono font-semibold text-slate-900 shadow-md group-hover:text-sky-700 transition-colors">
                    <Globe size={12} className="text-emerald-600" />
                    <span>{project.liveUrl.replace(/^https?:\/\/|\/$/g, "")}</span>
                    <ExternalLink size={11} />
                  </span>
                </a>
              ) : (
                <img
                  src={project.previewImage}
                  alt={`${project.title} interface preview`}
                  className="w-full aspect-video object-cover"
                />
              )}
            </div>
            <p className="text-[11px] font-mono text-slate-500 text-right">
              {project.categoryType === "production"
                ? "Illustrative product interface mockup representing implemented workflows"
                : "Project application screenshot"}
            </p>
          </motion.div>
        )}

        {/* Tech Stack Strip */}
        <div className="py-8 border-b border-slate-200/80 space-y-3">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold block">
            Technology Stack & Tooling
          </span>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech, idx) => (
              <Badge key={idx} variant="outline" className="px-3.5 py-1 text-xs shadow-xs">
                {tech}
              </Badge>
            ))}
          </div>
        </div>

        {/* Section: Architecture Diagram */}
        {project.architecture && (
          <div className="py-12 border-b border-slate-200/80 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold text-sky-700 uppercase tracking-wider">
              <Cpu size={14} />
              <span>System Topology & Data Pipeline</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Interactive System Architecture
            </h2>
            <p className="text-sm text-slate-600 max-w-2xl">
              End-to-end data ingestion, background execution pipelines, security boundaries, and persistence mechanisms.
            </p>

            <div className="pt-2">
              <ArchitectureDiagram
                architecture={project.architecture}
                title={project.title}
              />
            </div>
          </div>
        )}

        {/* Section: Core Technical Features */}
        {project.features && project.features.length > 0 && (
          <div className="py-12 border-b border-slate-200/80 space-y-8">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-sky-700 uppercase tracking-wider">
                <Layers size={14} />
                <span>Feature Implementations</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Verified System Capabilities
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6">
              {project.features.map((feature, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-sky-600 shrink-0" />
                    <h3 className="text-sm sm:text-base font-bold text-slate-900">
                      {feature.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-6">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Section: Engineering Challenges */}
        {project.engineeringChallenges && project.engineeringChallenges.length > 0 && (
          <div className="py-12 border-b border-slate-200/80 space-y-8">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-indigo-700 uppercase tracking-wider">
                <Terminal size={14} />
                <span>Technical Problem-Solving</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Engineering Challenges & Trade-offs
              </h2>
            </div>

            <div className="space-y-6">
              {project.engineeringChallenges.map((item, idx) => (
                <div key={idx} className="pl-5 border-l-2 border-indigo-400 space-y-1.5">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 font-mono">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.solution}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Section: Verified Business Outcome */}
        {project.businessOutcome && (
          <div className="py-10 border-b border-slate-200/80">
            <div className="pl-5 border-l-4 border-emerald-500 py-2 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-emerald-700 uppercase tracking-wider">
                <TrendingUp size={15} />
                <span>Reported Business Outcome</span>
              </div>
              <p className="text-base text-slate-900 leading-relaxed font-medium">
                {project.businessOutcome}
              </p>
            </div>
          </div>
        )}

        {/* Related Projects */}
        {relatedProjects.length > 0 && (
          <div className="pt-12 space-y-6">
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">
              Related Case Studies
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/80">
              {relatedProjects.map((rel, idx) => (
                <Link
                  key={rel.id}
                  to={`/projects/${rel.id}`}
                  className={`py-4 ${idx === 0 ? "sm:pr-8" : "sm:pl-8"} flex flex-col justify-between group`}
                >
                  <div>
                    <span className="text-[10px] font-mono text-slate-500 uppercase font-medium">
                      {rel.category}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-sky-700 transition-colors mt-1">
                      {rel.title}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2 mt-1">
                      {rel.overview}
                    </p>
                  </div>

                  <span className="text-xs font-mono text-sky-700 font-semibold flex items-center gap-1 mt-4">
                    <span>View Case Study</span>
                    <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
