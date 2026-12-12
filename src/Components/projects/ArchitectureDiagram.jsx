import React, { useState } from "react";
import { Copy, Check, Cpu } from "lucide-react";

export default function ArchitectureDiagram({ architecture, title }) {
  const [copied, setCopied] = useState(false);

  if (!architecture) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(architecture);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
      {/* Diagram Header Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-50 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400 inline-block"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block"></span>
          </div>
          <span className="text-xs font-mono text-slate-600 pl-2 border-l border-slate-200">
            {title ? `${title.toLowerCase().replace(/\s+/g, "-")}-architecture.spec` : "architecture-diagram.spec"}
          </span>
        </div>

        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-100 border border-slate-200 transition-colors"
          title="Copy architecture specification"
        >
          {copied ? (
            <>
              <Check size={12} className="text-emerald-600" />
              <span className="text-emerald-600 font-semibold">Copied</span>
            </>
          ) : (
            <>
              <Copy size={12} />
              <span>Copy Spec</span>
            </>
          )}
        </button>
      </div>

      {/* Crisp High-Contrast Spec Body */}
      <div className="p-5 overflow-x-auto bg-slate-900">
        <pre className="text-xs sm:text-sm font-mono text-sky-200 leading-relaxed whitespace-pre selection:bg-sky-500/30">
          {architecture}
        </pre>
      </div>

      {/* Footer Notes */}
      <div className="px-5 py-2.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-[11px] font-mono text-slate-600">
        <div className="flex items-center gap-2">
          <Cpu size={12} className="text-sky-600" />
          <span>System Topology & Service Ingestion Flow</span>
        </div>
        <span>Production Standard</span>
      </div>
    </div>
  );
}
