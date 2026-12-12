import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Server,
  Smartphone,
  Cloud,
  Radio,
  ArrowRight,
  Cpu,
} from "lucide-react";

const CAPABILITIES = [
  {
    id: "backend",
    title: "Backend Engineering & APIs",
    stack: "Node.js • Express • Sequelize • MySQL",
    icon: <Server size={18} />,
    accent: "text-sky-600",
    pillBg: "bg-sky-50 text-sky-700",
    summary:
      "Architecting normalized relational data models, composite indexing strategies, stateless JWT authentication, and ACID transactions that safeguard financial and user state consistency.",
    metrics: [
      { label: "Authentication", value: "JWT & bcrypt RBAC" },
      { label: "ORM & Modeling", value: "Sequelize Associations" },
      { label: "Code Structure", value: "MVC & Service Layer" },
      { label: "Concurrency", value: "ACID Transaction Locks" },
    ],
  },
  {
    id: "mobile",
    title: "Android & React Native",
    stack: "React Native • Kotlin • WorkManager • SQLite",
    icon: <Smartphone size={18} />,
    accent: "text-emerald-600",
    pillBg: "bg-emerald-50 text-emerald-700",
    summary:
      "Bridging native Android SDK capabilities with React Native through custom Kotlin native modules, WorkManager tasks, Headless JS execution, and local SQLite persistence.",
    metrics: [
      { label: "Background Sync", value: "Android WorkManager" },
      { label: "Offline First", value: "SQLite Local Queue" },
      { label: "VoIP Detection", value: "NotificationListener" },
      { label: "JS Bridge", value: "Native Kotlin Modules" },
    ],
  },
  {
    id: "cloud",
    title: "Cloud Automation & Email",
    stack: "AWS SES • AWS SNS • Amazon S3 • Node-Cron",
    icon: <Cloud size={18} />,
    accent: "text-amber-600",
    pillBg: "bg-amber-50 text-amber-700",
    summary:
      "Automated high-deliverability transactional and campaign workflows, real-time bounce suppression loops via SNS webhooks, and programmatic multipart MIME PDF generation from S3.",
    metrics: [
      { label: "Delivery Engine", value: "AWS SES v3 Throttled" },
      { label: "Event Loops", value: "AWS SNS Webhooks" },
      { label: "Attachments", value: "MIME Streaming + S3" },
      { label: "Scheduling", value: "Idempotent Cron Jobs" },
    ],
  },
  {
    id: "realtime",
    title: "Real-Time & Live Streaming",
    stack: "Socket.IO • HLS.js • Video.js • Meta Graph API",
    icon: <Radio size={18} />,
    accent: "text-indigo-600",
    pillBg: "bg-indigo-50 text-indigo-700",
    summary:
      "Constructing bidirectional WebSocket rooms for low-latency attendee chat and polls, adaptive bitrate HLS live video delivery, and automated Meta webhook lead capture.",
    metrics: [
      { label: "Video Playback", value: "HLS.js Adaptive Bitrate" },
      { label: "Live Chat & Polls", value: "Socket.IO Rooms" },
      { label: "Messaging", value: "Meta Graph Webhooks" },
      { label: "Access Control", value: "Signed JWT Streams" },
    ],
  },
];

export default function EngineeringBento() {
  const [activeId, setActiveId] = useState("backend");
  const current = CAPABILITIES.find((c) => c.id === activeId) || CAPABILITIES[0];

  return (
    <section className="py-24 relative bg-[#FAFBFD] border-t border-slate-200/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="max-w-2xl mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-sky-700 uppercase tracking-wider">
            <Cpu size={14} />
            <span>Full Stack Architecture & Depth</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Engineering Capabilities
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Select a domain below to inspect the production architecture patterns and tooling behind my work.
          </p>
        </div>

        {/* Interactive Split Showcase (Zero Grid of Identical Boxes) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Rail: Interactive Domain Selector */}
          <div className="lg:col-span-5 divide-y divide-slate-200/80 border-y border-slate-200/80">
            {CAPABILITIES.map((cap) => {
              const isSelected = cap.id === activeId;
              return (
                <button
                  key={cap.id}
                  onClick={() => setActiveId(cap.id)}
                  onMouseEnter={() => setActiveId(cap.id)}
                  className={`w-full text-left py-5 px-4 transition-all flex items-center justify-between gap-4 cursor-pointer ${
                    isSelected
                      ? "bg-white shadow-xs rounded-xl my-1 border-l-4 border-sky-600"
                      : "hover:bg-white/60"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span className={`p-2 rounded-lg ${isSelected ? cap.pillBg : "bg-slate-100 text-slate-500"}`}>
                      {cap.icon}
                    </span>
                    <div>
                      <h3 className={`text-sm sm:text-base font-bold ${isSelected ? "text-slate-900" : "text-slate-700"}`}>
                        {cap.title}
                      </h3>
                      <span className="text-[11px] font-mono text-slate-500 block mt-0.5">
                        {cap.stack}
                      </span>
                    </div>
                  </div>
                  <ArrowRight
                    size={15}
                    className={`shrink-0 transition-transform ${
                      isSelected ? "text-sky-600 translate-x-1" : "text-slate-300"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Panel: Fluid Spec Readout */}
          <div className="lg:col-span-7 lg:pl-4 space-y-8">
            <div className="space-y-4">
              <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold ${current.pillBg}`}>
                {current.icon}
                <span>{current.stack}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {current.title}
              </h3>

              <p className="text-base text-slate-600 leading-relaxed">
                {current.summary}
              </p>
            </div>

            {/* Clean Typographic Specs Grid (No Outer Card Border) */}
            <div className="grid grid-cols-2 gap-x-8 gap-y-6 pt-6 border-t border-slate-200/80">
              {current.metrics.map((m, idx) => (
                <div key={idx} className="space-y-1">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 block">
                    {m.label}
                  </span>
                  <span className="text-sm sm:text-base font-bold text-slate-900 font-mono">
                    {m.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                to="/engineering"
                className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-sky-700 hover:text-sky-600 transition-colors"
              >
                <span>Deep-Dive Engineering Paradigms</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
