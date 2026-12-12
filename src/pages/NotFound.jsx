import React from "react";
import { Link } from "react-router-dom";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="pt-36 pb-24 max-w-2xl mx-auto px-4 text-center space-y-6 min-h-[70vh] flex flex-col items-center justify-center">
      <div className="text-7xl font-extrabold font-mono tracking-tight gradient-text-cyan">
        404
      </div>
      <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
        Endpoint Not Found
      </h1>
      <p className="text-sm text-slate-600 max-w-md mx-auto">
        The route you are navigating to does not exist in this deployment.
      </p>

      <Link
        to="/"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 text-white font-semibold text-xs shadow-md hover:from-sky-500 hover:to-indigo-500 transition-all"
      >
        <Home size={14} />
        <span>Return to Homepage</span>
      </Link>
    </div>
  );
}
