import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowRight,
  Mail,
  Github,
  Linkedin,
} from "lucide-react";
import { personal } from "../../data/personal";
import { buttonVariants } from "../ui/button";
import { Badge } from "../ui/badge";
import SystemVisualization from "./SystemVisualization";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-16 overflow-hidden bg-[#FAFBFD]">
      {/* Atmospheric mesh gradients */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-tr from-sky-200/45 via-indigo-200/30 to-emerald-100/35 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="max-w-4xl space-y-7"
        >
          {/* Eyebrow + Live Status */}
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            <Badge variant="sky" className="uppercase tracking-wider font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-600 animate-pulse" />
              <span>{personal.eyebrow}</span>
            </Badge>
            <Badge variant="emerald">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>{personal.availability}</span>
            </Badge>
          </div>

          {/* Oversized Editorial Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-[4.25rem] font-extrabold tracking-[-0.035em] text-slate-900 leading-[1.06]">
            I build software that{" "}
            <span className="gradient-text-cyan">solves real problems.</span>
          </h1>

          {/* Supporting Text */}
          <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl font-normal">
            Hey, I'm <strong className="text-slate-900 font-semibold">Suraj Bhan Singh</strong>. With {personal.experienceYears} years of experience, I engineer full-stack web apps, resilient backend APIs, Android integrations, and cloud automation platforms.
          </p>

          {/* Clean Inline Capabilities Strip */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-mono text-slate-600">
            {personal.technicalLabels.map((label, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-2 hover:text-sky-700 transition-colors cursor-default"
              >
                <span className="text-sky-500 font-bold">#</span>
                <span>{label}</span>
              </span>
            ))}
          </div>

          {/* shadcn CTAs & Social Connect */}
          <div className="pt-3 flex flex-wrap items-center gap-4">
            <Link
              to="/projects"
              className={buttonVariants({ variant: "default", size: "lg" })}
            >
              <span>Explore Case Studies</span>
              <ArrowRight size={16} />
            </Link>

            <Link
              to="/contact"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              <span>Get in Touch</span>
              <Mail size={15} />
            </Link>

            <div className="flex items-center gap-2 sm:pl-4 sm:border-l sm:border-slate-200/80">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full text-slate-600 hover:text-slate-950 hover:bg-white/90 transition-all"
                aria-label="GitHub Profile"
                title="GitHub Profile"
              >
                <Github size={18} />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full text-slate-600 hover:text-sky-700 hover:bg-white/90 transition-all"
                aria-label="LinkedIn Profile"
                title="LinkedIn Profile"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="p-2.5 rounded-full text-slate-600 hover:text-indigo-700 hover:bg-white/90 transition-all"
                aria-label="Send email"
                title="Send email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Interactive React Flow Topology Canvas */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: "easeOut" }}
          className="mt-16"
        >
          <SystemVisualization />
        </motion.div>
      </div>
    </section>
  );
}
