import React, { useState } from "react";
import { Link } from "react-router-dom";
import Hero from "../Components/home/Hero";
import FeaturedProjects from "../Components/home/FeaturedProjects";
import EngineeringBento from "../Components/home/EngineeringBento";
import ExperiencePreview from "../Components/home/ExperiencePreview";
import { skillCategories } from "../data/skills";
import { personal } from "../data/personal";
import { ArrowRight, Mail, Code2 } from "lucide-react";

export default function Home() {
  const [selectedSkillCat, setSelectedSkillCat] = useState("All");

  const visibleSkills =
    selectedSkillCat === "All"
      ? skillCategories.flatMap((group) =>
          group.skills.map((skill) => ({ skill, category: group.category }))
        )
      : (skillCategories.find((g) => g.category === selectedSkillCat)?.skills || []).map(
          (skill) => ({ skill, category: selectedSkillCat })
        );

  return (
    <div className="min-h-screen bg-[#FAFBFD]">
      {/* 1. Hero Section with Interactive System Topology */}
      <Hero />

      {/* 2. Featured Production Projects (Editorial Rows) */}
      <FeaturedProjects />

      {/* 3. Interactive Engineering Capabilities */}
      <EngineeringBento />

      {/* 4. Experience Vertical Timeline */}
      <ExperiencePreview />

      {/* 5. Interactive Skills Explorer (Fluid Filter + Pill Cloud, Zero Boxes) */}
      <section className="py-24 relative bg-[#FAFBFD] border-t border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
            <div className="space-y-2.5 max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-sky-700 uppercase tracking-wider">
                <Code2 size={14} />
                <span>Technology Landscape</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
                Technical Skills & Tooling
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Curated stack of languages, frameworks, cloud services, and databases used across production systems.
              </p>
            </div>

            {/* Category Filter Strip */}
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setSelectedSkillCat("All")}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                  selectedSkillCat === "All"
                    ? "bg-slate-900 text-white font-semibold shadow-xs"
                    : "bg-white text-slate-600 hover:text-slate-950 shadow-xs"
                }`}
              >
                All
              </button>
              {skillCategories.map((group) => (
                <button
                  key={group.category}
                  onClick={() => setSelectedSkillCat(group.category)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                    selectedSkillCat === group.category
                      ? "bg-sky-600 text-white font-semibold shadow-xs"
                      : "bg-white text-slate-600 hover:text-slate-950 shadow-xs"
                  }`}
                >
                  {group.category}
                </button>
              ))}
            </div>
          </div>

          {/* Spacious Interactive Pill Cloud */}
          <div className="flex flex-wrap gap-2.5 pt-2">
            {visibleSkills.map((item, idx) => (
              <span
                key={`${item.category}-${item.skill}-${idx}`}
                title={item.category}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-mono text-slate-800 bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)] hover:shadow-md hover:text-sky-700 hover:-translate-y-0.5 transition-all cursor-default"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500/70" />
                <span>{item.skill}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Full-Bleed Contact CTA */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-b from-white to-sky-50/60 border-t border-slate-200/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 text-emerald-700 text-xs font-mono font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{personal.availability}</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Let's build something <span className="gradient-text-cyan">meaningful.</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto leading-relaxed">
            Whether you're hiring for a Full Stack Developer, Backend Engineer, or exploring a technical collaboration, I'd be glad to discuss how my engineering can add value.
          </p>

          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-semibold text-white bg-slate-900 hover:bg-sky-700 shadow-lg shadow-slate-900/15 transition-all transform hover:-translate-y-0.5"
            >
              <span>Get in Touch</span>
              <Mail size={16} />
            </Link>

            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full text-sm font-semibold text-slate-800 bg-white hover:bg-slate-100 shadow-xs transition-all transform hover:-translate-y-0.5"
            >
              <span>Browse All Case Studies</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
