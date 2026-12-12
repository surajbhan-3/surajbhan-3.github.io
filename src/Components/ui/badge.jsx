import React from "react";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-[11px] font-mono font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "bg-slate-900 text-white",
        secondary: "bg-slate-100 text-slate-700 hover:bg-slate-200/70",
        sky: "bg-sky-50 text-sky-700 border border-sky-200/70",
        indigo: "bg-indigo-50 text-indigo-700 border border-indigo-200/70",
        emerald: "bg-emerald-50 text-emerald-700 border border-emerald-200/70",
        amber: "bg-amber-50 text-amber-800 border border-amber-200/70",
        purple: "bg-purple-50 text-purple-700 border border-purple-200/70",
        outline: "border border-slate-200 text-slate-700 bg-white",
      },
    },
    defaultVariants: {
      variant: "secondary",
    },
  }
);

export function Badge({ className, variant, ...props }) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { badgeVariants };
