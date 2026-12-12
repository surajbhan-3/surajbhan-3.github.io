import React from "react";
import {
  User,
  GraduationCap,
  Target,
  Compass,
  MapPin,
} from "lucide-react";
import { education, transitionStory } from "../data/education";
import { personal } from "../data/personal";

export default function About() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#FAFBFD]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-20">
        {/* Editorial Header (No profile photo here — photo stays exclusively in Navbar) */}
        <div className="max-w-3xl space-y-5 pb-12 border-b border-slate-200/80">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-sky-700 uppercase tracking-wider">
            <User size={14} />
            <span>Profile & Background</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-[-0.03em] leading-[1.08]">
            {personal.name}
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 leading-relaxed font-normal">
            Full Stack Developer and Backend Engineer based in Pune, Maharashtra. Passionate about developing reliable, maintainable applications that solve real business problems.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-500 pt-1">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={13} className="text-sky-600" />
              <span>{personal.location}</span>
            </span>
            <span className="text-slate-300">/</span>
            <span className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>{personal.experienceYears} years experience</span>
            </span>
          </div>
        </div>

        {/* Split Editorial Story (Mechanical -> Software) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-sky-700 uppercase tracking-wider">
              <Compass size={14} />
              <span>Engineering Journey</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
              {transitionStory.title}
            </h2>
          </div>

          <div className="lg:col-span-8 text-base sm:text-lg text-slate-700 leading-[1.8] space-y-4 whitespace-pre-line font-normal">
            {transitionStory.narrative}
          </div>
        </div>

        {/* Vertical Education Timeline Spine */}
        <div className="pt-16 border-t border-slate-200/80 space-y-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-emerald-700 uppercase tracking-wider">
              <GraduationCap size={15} />
              <span>Academic & Technical Education</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Education & Intensive Training
            </h2>
          </div>

          <div className="relative pl-6 sm:pl-10 border-l-2 border-slate-200 space-y-10">
            {education.map((item, idx) => (
              <div key={idx} className="relative">
                <span className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-3.5 h-3.5 rounded-full bg-emerald-500 ring-4 ring-[#FAFBFD]" />
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                  <div className="md:col-span-4 space-y-1">
                    <span className="text-xs font-mono font-semibold text-emerald-700">
                      {item.duration}
                    </span>
                    <div className="text-xs font-mono text-slate-500">
                      {item.institution}
                    </div>
                  </div>
                  <div className="md:col-span-8 space-y-2">
                    <h3 className="text-lg font-bold text-slate-900">
                      {item.degree}
                    </h3>
                    <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block">
                      {item.type}
                    </span>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Core Principles Strip (Open Typographic Columns) */}
        <div className="pt-16 border-t border-slate-200/80 space-y-8">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-sky-700 uppercase tracking-wider">
              <Target size={15} />
              <span>Work Ethic & Principles</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Engineering Principles I Stand By
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200/80">
            <div className="py-6 md:py-0 md:pr-8 space-y-2">
              <span className="text-xs font-mono text-sky-600 font-bold">01</span>
              <h3 className="font-bold text-slate-900 text-base">Dependability Over Hype</h3>
              <p className="text-sm leading-relaxed text-slate-600">
                Choose proven, maintainable technologies that solve the business problem with high uptime rather than over-engineering for speculative scale.
              </p>
            </div>

            <div className="py-6 md:py-0 md:px-8 space-y-2">
              <span className="text-xs font-mono text-indigo-600 font-bold">02</span>
              <h3 className="font-bold text-slate-900 text-base">Defensive System Design</h3>
              <p className="text-sm leading-relaxed text-slate-600">
                Assume network drops, background task interruptions, rate limits, and third-party webhook retries. Build idempotency into every critical workflow.
              </p>
            </div>

            <div className="py-6 md:py-0 md:pl-8 space-y-2">
              <span className="text-xs font-mono text-emerald-600 font-bold">03</span>
              <h3 className="font-bold text-slate-900 text-base">Product-Minded Engineering</h3>
              <p className="text-sm leading-relaxed text-slate-600">
                Software exists to solve real operational bottlenecks—whether replacing costly third-party SaaS subscriptions with reliable in-house tools or automating high-volume communication delivery.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
