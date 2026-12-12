import React, { useState, useMemo, useCallback } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  Handle,
  Position,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { motion, AnimatePresence } from "motion/react";
import {
  Server,
  Layers,
  Database,
  Cloud,
  Cpu,
  Radio,
  Sparkles,
} from "lucide-react";
import { Badge } from "../ui/badge";

const NODE_SPECS = {
  frontend: {
    step: "01",
    title: "Client Layer",
    subtitle: "React 19 / React Native",
    details:
      "High-performance web interfaces in React.js 19 paired with cross-platform mobile clients in React Native & custom Kotlin native modules.",
    stats: "Redux Toolkit • Kotlin Native Modules",
    badgeVariant: "sky",
  },
  gateway: {
    step: "02",
    title: "API Gateway",
    subtitle: "JWT / HMAC / Rate Limit",
    details:
      "Stateless JWT verification, bcrypt role access control, CORS boundaries, and cryptographic HMAC SHA-256 webhook signature validation.",
    stats: "JWT RBAC • HMAC Verification",
    badgeVariant: "indigo",
  },
  backend: {
    step: "03",
    title: "Node.js Core",
    subtitle: "Express REST / Socket.IO",
    details:
      "Modular Express.js controllers, idempotent ingestion endpoints, Sequelize ACID transactions, and live Socket.IO event rooms.",
    stats: "Node.js ESM • Express • Socket.IO",
    badgeVariant: "emerald",
  },
  database: {
    step: "04",
    title: "Storage & Cache",
    subtitle: "MySQL / SQLite",
    details:
      "Normalized relational schemas, composite key indexing for deduplication, atomic credit ledgers, and SQLite offline queues on Android.",
    stats: "MySQL • Sequelize • SQLite",
    badgeVariant: "sky",
  },
  jobs: {
    step: "05",
    title: "Async Workers",
    subtitle: "Node-Cron & WorkManager",
    details:
      "Resilient scheduled jobs for multi-tier campaign dispatches, inactivity push reminders, and WorkManager background Android sync.",
    stats: "Node-Cron • Android WorkManager",
    badgeVariant: "purple",
  },
  cloud: {
    step: "06",
    title: "AWS Cloud",
    subtitle: "SES / SNS / Amazon S3",
    details:
      "High-deliverability SES transactional & bulk email flows, S3 PDF attachments, and SNS webhook loops for automatic bounce suppression.",
    stats: "AWS SES • AWS SNS • S3",
    badgeVariant: "amber",
  },
};

const ICON_MAP = {
  frontend: <Layers size={16} className="text-sky-600" />,
  gateway: <Radio size={16} className="text-indigo-600" />,
  backend: <Server size={16} className="text-emerald-600" />,
  database: <Database size={16} className="text-cyan-700" />,
  jobs: <Cpu size={16} className="text-purple-600" />,
  cloud: <Cloud size={16} className="text-amber-600" />,
};

function ArchitectureNode({ data, selected }) {
  const isActive = data.isActive || selected;
  return (
    <div
      className={`px-4 py-2.5 rounded-2xl transition-all duration-200 cursor-pointer flex items-center gap-2.5 min-w-[185px] backdrop-blur-md ${
        isActive
          ? "bg-white ring-2 ring-sky-500 shadow-lg shadow-sky-500/15"
          : "bg-white/95 hover:bg-white shadow-sm border border-slate-200/80"
      }`}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!w-2 !h-2 !bg-sky-500 !border-white"
      />
      <span className="shrink-0 p-1.5 rounded-xl bg-slate-50 border border-slate-200/70">
        {ICON_MAP[data.nodeId]}
      </span>
      <div className="min-w-0">
        <div className="text-xs font-bold text-slate-900 leading-tight truncate">
          {data.title}
        </div>
        <div className="text-[10px] font-mono text-slate-500 truncate mt-0.5">
          {data.subtitle}
        </div>
      </div>
      <Handle
        type="source"
        position={Position.Right}
        className="!w-2 !h-2 !bg-indigo-500 !border-white"
      />
    </div>
  );
}

const nodeTypes = { archNode: ArchitectureNode };

const INITIAL_EDGES = [
  {
    id: "e1-2",
    source: "frontend",
    target: "gateway",
    animated: true,
    style: { stroke: "#0284C7", strokeWidth: 2 },
  },
  {
    id: "e2-3",
    source: "gateway",
    target: "backend",
    animated: true,
    style: { stroke: "#4F46E5", strokeWidth: 2 },
  },
  {
    id: "e3-4",
    source: "backend",
    target: "database",
    animated: true,
    style: { stroke: "#059669", strokeWidth: 2 },
  },
  {
    id: "e3-5",
    source: "backend",
    target: "jobs",
    animated: true,
    style: { stroke: "#7C3AED", strokeWidth: 2 },
  },
  {
    id: "e3-6",
    source: "backend",
    target: "cloud",
    animated: true,
    style: { stroke: "#D97706", strokeWidth: 2 },
  },
];

export default function SystemVisualization() {
  const [activeId, setActiveId] = useState("backend");

  const nodes = useMemo(
    () => [
      {
        id: "frontend",
        type: "archNode",
        position: { x: 20, y: 120 },
        data: { nodeId: "frontend", ...NODE_SPECS.frontend, isActive: activeId === "frontend" },
      },
      {
        id: "gateway",
        type: "archNode",
        position: { x: 255, y: 120 },
        data: { nodeId: "gateway", ...NODE_SPECS.gateway, isActive: activeId === "gateway" },
      },
      {
        id: "backend",
        type: "archNode",
        position: { x: 490, y: 120 },
        data: { nodeId: "backend", ...NODE_SPECS.backend, isActive: activeId === "backend" },
      },
      {
        id: "database",
        type: "archNode",
        position: { x: 745, y: 20 },
        data: { nodeId: "database", ...NODE_SPECS.database, isActive: activeId === "database" },
      },
      {
        id: "jobs",
        type: "archNode",
        position: { x: 745, y: 120 },
        data: { nodeId: "jobs", ...NODE_SPECS.jobs, isActive: activeId === "jobs" },
      },
      {
        id: "cloud",
        type: "archNode",
        position: { x: 745, y: 220 },
        data: { nodeId: "cloud", ...NODE_SPECS.cloud, isActive: activeId === "cloud" },
      },
    ],
    [activeId]
  );

  const handleNodeClick = useCallback((_, node) => {
    setActiveId(node.id);
  }, []);

  const selected = NODE_SPECS[activeId] || NODE_SPECS.backend;

  return (
    <div className="relative pt-8 pb-4 border-t border-slate-200/80">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
        <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-slate-600">
          <Sparkles size={13} className="text-sky-600" />
          <span>Interactive Architecture Canvas (React Flow) — Click or Drag Any Node</span>
        </div>
        <Badge variant="sky">Live Topology</Badge>
      </div>

      {/* Interactive React Flow Canvas */}
      <div className="w-full h-[320px] sm:h-[340px] rounded-2xl overflow-hidden bg-gradient-to-br from-white via-slate-50/90 to-sky-50/40 border border-slate-200/80 shadow-sm">
        <ReactFlow
          nodes={nodes}
          edges={INITIAL_EDGES}
          nodeTypes={nodeTypes}
          onNodeClick={handleNodeClick}
          onNodeMouseEnter={handleNodeClick}
          fitView
          fitViewOptions={{ padding: 0.22 }}
          panOnDrag={false}
          zoomOnScroll={false}
          preventScrolling={false}
          nodesConnectable={false}
          proOptions={{ hideAttribution: true }}
        >
          <Background variant="dots" gap={22} size={1.2} color="#CBD5E1" />
          <Controls showInteractive={false} className="!shadow-xs !border-slate-200 !rounded-xl" />
        </ReactFlow>
      </div>

      {/* Animated Spec Readout Strip */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeId}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
          className="mt-4 flex flex-col md:flex-row md:items-center justify-between gap-4 px-5 py-4 rounded-2xl bg-slate-900 text-slate-100 shadow-lg"
        >
          <div className="space-y-1">
            <div className="flex items-center gap-2.5 text-xs font-mono">
              <span className="text-sky-400 font-bold">{selected.step}</span>
              <span className="font-bold text-white uppercase tracking-wider">
                {selected.title}
              </span>
              <span className="text-slate-400">•</span>
              <span className="text-sky-300">{selected.subtitle}</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
              {selected.details}
            </p>
          </div>

          <div className="text-[11px] font-mono text-sky-300 bg-white/10 px-3.5 py-1.5 rounded-full whitespace-nowrap self-start md:self-center">
            {selected.stats}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
