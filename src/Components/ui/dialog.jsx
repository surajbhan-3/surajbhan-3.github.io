import React from "react";
import { cn } from "../../lib/utils";

export function Dialog({ open, onClose, children, className }) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[200] flex items-start justify-center pt-20 sm:pt-24 px-4 bg-slate-900/35 backdrop-blur-sm animate-in fade-in duration-150"
      onClick={() => onClose(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        className={cn(
          "w-full max-w-2xl bg-white border border-slate-200/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[78vh]",
          className
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}
