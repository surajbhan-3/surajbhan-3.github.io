import React from "react";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { experience } from "../data/experience";

export default function Experience() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#FAFBFD]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="max-w-3xl space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-sky-700 uppercase tracking-wider">
            <Briefcase size={14} />
            <span>Employment & Work History</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-[-0.03em]">
            Professional Experience
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Detailed breakdown of production software contributions, architectural ownership, and full-stack development.
          </p>
        </div>

        {/* Continuous Timeline Spine */}
        <div className="relative pl-6 sm:pl-10 border-l-2 border-slate-200 space-y-16">
          {experience.map((exp) => (
            <div key={exp.id} className="relative space-y-6">
              <span className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-3.5 h-3.5 rounded-full bg-sky-600 ring-4 ring-[#FAFBFD]" />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200/80">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono">
                    <span className="text-sky-700 font-semibold uppercase tracking-wider">
                      {exp.type}
                    </span>
                    <span className="text-slate-300">/</span>
                    <span className="text-slate-500 inline-flex items-center gap-1">
                      <MapPin size={12} /> {exp.location}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
                    {exp.role}
                  </h2>
                  <h3 className="text-base text-slate-700 font-semibold">
                    {exp.company}
                  </h3>
                </div>

                <div className="inline-flex items-center gap-2 text-xs font-mono text-slate-700 bg-white px-3.5 py-1.5 rounded-full shadow-xs shrink-0 self-start sm:self-center">
                  <Calendar size={13} className="text-sky-600" />
                  <span>
                    {exp.startDate} — {exp.endDate}
                  </span>
                </div>
              </div>

              <div className="pl-4 border-l-2 border-sky-600 text-xs sm:text-sm font-mono text-slate-800 py-1">
                <strong className="text-sky-700 block text-[11px] uppercase mb-0.5">
                  Core Engineering Scope
                </strong>
                {exp.highlight}
              </div>

              <ul className="space-y-3">
                {exp.responsibilities.map((resp, rIdx) => (
                  <li key={rIdx} className="flex items-start gap-3 text-sm sm:text-base text-slate-700 leading-relaxed">
                    <span className="text-sky-600 font-bold mt-0.5">→</span>
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-2">
                {exp.techStack.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-3 py-1 rounded-full text-xs font-mono text-slate-700 bg-white shadow-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
