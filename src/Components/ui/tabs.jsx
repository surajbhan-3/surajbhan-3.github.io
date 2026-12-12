import React from "react";
import { cn } from "../../lib/utils";

export function TabsList({ className, children, ...props }) {
  return (
    <div
      role="tablist"
      className={cn(
        "inline-flex flex-wrap items-center gap-1 rounded-full bg-slate-100/90 p-1 border border-slate-200/70",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function TabsTrigger({ active, className, children, ...props }) {
  return (
    <button
      role="tab"
      aria-selected={active}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-mono transition-all cursor-pointer",
        active
          ? "bg-white text-slate-900 font-semibold shadow-sm"
          : "text-slate-600 hover:text-slate-950",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
