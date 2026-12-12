import React from "react";
import { Link } from "react-router-dom";
import { Briefcase, Calendar, MapPin, ArrowRight } from "lucide-react";
import { experience } from "../../data/experience";

export default function ExperiencePreview() {
  return (
    <section className="py-24 relative bg-white border-t border-slate-200/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-16 gap-4">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-sky-700 uppercase tracking-wider">
              <Briefcase size={14} />
              <span>Career & Practical Experience</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
              Professional Journey
            </h2>
            <p className="text-base text-slate-600 max-w-xl">
              From intensive 1,200+ hour apprenticeship to production full-stack engineering at Kryzen Biotech.
            </p>
          </div>

          <Link
            to="/experience"
            className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-sky-700 hover:text-sky-600 transition-colors shrink-0"
          >
            <span>Full Experience Timeline</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Continuous Vertical Spine Timeline (Zero Boxes) */}
        <div className="relative pl-6 sm:pl-10 border-l-2 border-slate-200 space-y-14">
          {experience.map((item) => (
            <div key={item.id} className="relative">
              {/* Glowing Timeline Marker Dot */}
              <span className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-3.5 h-3.5 rounded-full bg-sky-600 ring-4 ring-white shadow-sm" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left Column: Company, Role & Metadata */}
                <div className="lg:col-span-4 space-y-2">
                  <span className="text-xs font-mono text-sky-700 font-bold uppercase tracking-wider">
                    {item.company}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                    {item.role}
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-slate-500 pt-1">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar size={12} className="text-slate-400" />
                      {item.startDate} — {item.endDate}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin size={12} className="text-slate-400" />
                      {item.location}
                    </span>
                  </div>
                </div>

                {/* Right Column: Highlight, Responsibilities & Tech Stack */}
                <div className="lg:col-span-8 space-y-4">
                  <p className="text-xs sm:text-sm font-mono text-sky-800 bg-sky-50/80 border-l-2 border-sky-600 px-4 py-2.5 rounded-r-xl font-medium">
                    {item.highlight}
                  </p>

                  <ul className="space-y-2.5">
                    {item.responsibilities.slice(0, 4).map((resp, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                        <span className="text-sky-600 font-bold mt-0.5">→</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-x-3 gap-y-1.5 pt-2 text-[11px] font-mono text-slate-500">
                    {item.techStack.map((tech, i) => (
                      <span key={i} className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
