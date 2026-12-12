import React from "react";
import { Link } from "react-router-dom";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  ArrowUp,
} from "lucide-react";
import { personal } from "../../data/personal";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-slate-200/80 bg-white pt-16 pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-200/80">
          {/* Brand & summary */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-xs font-mono text-emerald-700 font-semibold">
                {personal.availability}
              </span>
            </div>

            <h3 className="text-lg font-extrabold text-slate-900 tracking-tight">
              {personal.name}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed max-w-md">
              Full Stack Developer & Backend Engineer with ~2.5 years of hands-on
              experience engineering scalable backend architectures, Android integrations,
              and business automation systems.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full text-slate-600 hover:text-slate-950 hover:bg-slate-100 transition-colors"
                aria-label="GitHub"
              >
                <Github size={17} />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full text-slate-600 hover:text-sky-700 hover:bg-slate-100 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={17} />
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="p-2 rounded-full text-slate-600 hover:text-indigo-700 hover:bg-slate-100 transition-colors"
                aria-label="Email"
              >
                <Mail size={17} />
              </a>
              <a
                href={`https://wa.me/${personal.phone.replace(/[^0-9]/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full text-slate-600 hover:text-emerald-700 hover:bg-slate-100 transition-colors"
                aria-label="WhatsApp"
              >
                <Phone size={17} />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-slate-600 hover:text-sky-700 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-slate-600 hover:text-sky-700 transition-colors">
                  Projects & Case Studies
                </Link>
              </li>
              <li>
                <Link to="/engineering" className="text-slate-600 hover:text-sky-700 transition-colors">
                  Engineering Thinking
                </Link>
              </li>
              <li>
                <Link to="/experience" className="text-slate-600 hover:text-sky-700 transition-colors">
                  Experience & Timeline
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-600 hover:text-sky-700 transition-colors">
                  About & Background
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-600 hover:text-sky-700 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Featured Case Studies */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold">
              Key Production Systems
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/projects/sales-call-telemetry"
                  className="text-slate-600 hover:text-sky-700 transition-colors"
                >
                  Sales Call Telemetry Platform
                </Link>
              </li>
              <li>
                <Link
                  to="/projects/aws-email-platform"
                  className="text-slate-600 hover:text-amber-700 transition-colors"
                >
                  AWS Email Automation
                </Link>
              </li>
              <li>
                <Link
                  to="/projects/eat-pure-greens"
                  className="text-slate-600 hover:text-emerald-700 transition-colors"
                >
                  Eat Pure Greens App
                </Link>
              </li>
              <li>
                <Link
                  to="/projects/webinar-streaming-platform"
                  className="text-slate-600 hover:text-indigo-700 transition-colors"
                >
                  Webinar Live Streaming
                </Link>
              </li>
              <li>
                <Link
                  to="/projects/meta-messaging-automation"
                  className="text-slate-600 hover:text-purple-700 transition-colors"
                >
                  Meta Webhook Automation
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-mono">
          <div>
            <span>Built with React 19, Vite & Tailwind CSS</span>
          </div>

          <div className="flex items-center gap-4">
            <span>Pune, Maharashtra, India</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-slate-700 hover:text-slate-950 font-semibold transition-colors cursor-pointer"
              title="Back to top"
            >
              <span>Back to top</span>
              <ArrowUp size={13} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
