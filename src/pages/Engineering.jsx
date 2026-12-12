import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cpu, Compass, BarChart3 } from "lucide-react";
import { engineeringTopics, currentlyExploring } from "../data/engineeringTopics";
import { Badge } from "../Components/ui/badge";
import StackDistributionChart from "../Components/engineering/StackDistributionChart";

export default function Engineering() {
  const [selectedTopic, setSelectedTopic] = useState(engineeringTopics[0]);

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#FAFBFD]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="max-w-3xl space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-sky-700 uppercase tracking-wider">
            <Cpu size={14} />
            <span>Engineering Principles & System Design</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-[-0.03em]">
            How I Think About Software Architecture
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            A visual showcase of production engineering paradigms, reliability patterns, and architectural trade-offs applied across real backend services and mobile integrations.
          </p>
        </div>

        {/* Interactive Split Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-24 items-start">
          <div className="lg:col-span-5 divide-y divide-slate-200/80 border-y border-slate-200/80">
            {engineeringTopics.map((topic) => {
              const active = selectedTopic.id === topic.id;
              return (
                <button
                  key={topic.id}
                  onClick={() => setSelectedTopic(topic)}
                  className={`w-full text-left py-4 px-4 transition-all flex flex-col gap-1 cursor-pointer ${
                    active
                      ? "bg-white border-l-4 border-sky-600 shadow-xs"
                      : "hover:bg-white/60"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h3
                      className={`text-sm font-bold font-mono ${
                        active ? "text-sky-700" : "text-slate-900"
                      }`}
                    >
                      {topic.title}
                    </h3>
                    {active && (
                      <span className="w-2 h-2 rounded-full bg-sky-600 animate-pulse" />
                    )}
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-1 font-sans">
                    {topic.summary}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 lg:sticky lg:top-28 lg:pl-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedTopic.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between pb-4 border-b border-slate-200/80">
                  <span className="text-xs font-mono text-sky-700 font-semibold uppercase tracking-wider">
                    Technical Specification
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    #{selectedTopic.id}
                  </span>
                </div>

                <div className="space-y-3">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    {selectedTopic.title}
                  </h2>
                  <p className="text-base text-slate-600 leading-relaxed">
                    {selectedTopic.summary}
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-slate-900 text-slate-100 space-y-2.5 shadow-lg">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-sky-400 font-semibold block">
                    Production Implementation Context
                  </span>
                  <p className="text-xs sm:text-sm text-slate-200 font-mono leading-relaxed">
                    {selectedTopic.details}
                  </p>
                </div>

                <div className="space-y-2.5 pt-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold block">
                    Relevant Tools & Ecosystem
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {selectedTopic.tags.map((tag, idx) => (
                      <Badge key={idx} variant="sky">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Recharts Visualization: Technology Stack Coverage Across Domains */}
        <div className="py-16 border-t border-slate-200/80 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-indigo-700 uppercase tracking-wider">
              <BarChart3 size={14} />
              <span>Recharts Telemetry</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Verified Stack Coverage by Layer
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Distribution of the concrete languages, frameworks, mobile SDKs, relational databases, and AWS cloud integrations listed in my stack — hover any bar to inspect the exact tools.
            </p>
          </div>

          <div className="lg:col-span-7 bg-white/90 rounded-3xl p-6 shadow-sm">
            <StackDistributionChart />
          </div>
        </div>

        {/* Section: Currently Exploring */}
        <div className="pt-16 border-t border-slate-200/80 space-y-10">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-purple-700 uppercase tracking-wider">
              <Compass size={14} />
              <span>Continuous Growth & Systems Exploration</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Currently Exploring & Deepening
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Active engineering curiosities, advanced system design studies, and algorithmic concepts I am currently practicing and exploring.
            </p>
            <span className="text-[11px] font-mono text-amber-800 block pt-1">
              Note: Exploratory learning and design studies, distinguished from active production deployments.
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
            {currentlyExploring.map((item, idx) => (
              <div key={idx} className="space-y-2 pt-4 border-t border-slate-200/80">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <Badge variant="purple">{item.category}</Badge>
                  <span className="text-slate-400">{item.status}</span>
                </div>

                <h3 className="text-base font-bold text-slate-900 tracking-tight">
                  {item.topic}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
