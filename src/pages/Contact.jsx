import React, { useState } from "react";
import {
  Mail,
  Linkedin,
  Github,
  Phone,
  Send,
  Check,
  Copy,
  ArrowUpRight,
  MessageSquare,
} from "lucide-react";
import { personal } from "../data/personal";
import { Button } from "../Components/ui/button";
import { Input } from "../Components/ui/input";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    const mailtoUrl = `mailto:${personal.email}?subject=${encodeURIComponent(
      formData.subject || `Inquiry from ${formData.name}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    window.location.href = mailtoUrl;

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 5000);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#FAFBFD]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="max-w-3xl space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-sky-700 uppercase tracking-wider">
            <MessageSquare size={14} />
            <span>Direct Channels</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-[-0.03em]">
            Let's build something <span className="gradient-text-cyan">meaningful.</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Whether you're hiring for a software engineering role or exploring a technical collaboration, I'd be happy to connect.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Clean Hairline-Separated Contact List */}
          <div className="lg:col-span-5 divide-y divide-slate-200/80 border-y border-slate-200/80">
            <div className="py-5 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block">
                  Primary Email
                </span>
                <a
                  href={`mailto:${personal.email}`}
                  className="text-base font-bold text-slate-900 hover:text-sky-700 transition-colors flex items-center gap-2 mt-1 truncate"
                >
                  <Mail size={16} className="text-sky-600 shrink-0" />
                  <span className="truncate">{personal.email}</span>
                </a>
              </div>
              <Button variant="outline" size="sm" onClick={handleCopyEmail}>
                {copiedEmail ? (
                  <>
                    <Check size={12} className="text-emerald-600" />
                    <span className="text-emerald-700">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={12} />
                    <span>Copy</span>
                  </>
                )}
              </Button>
            </div>

            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="py-5 flex items-center justify-between gap-4 group"
            >
              <div>
                <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block">
                  LinkedIn
                </span>
                <span className="text-base font-bold text-slate-900 group-hover:text-sky-700 transition-colors flex items-center gap-2 mt-1">
                  <Linkedin size={16} className="text-indigo-600 shrink-0" />
                  <span>linkedin.com/in/surajbhan-singh</span>
                </span>
              </div>
              <ArrowUpRight size={17} className="text-slate-400 group-hover:text-sky-600 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="py-5 flex items-center justify-between gap-4 group"
            >
              <div>
                <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block">
                  GitHub
                </span>
                <span className="text-base font-bold text-slate-900 group-hover:text-sky-700 transition-colors flex items-center gap-2 mt-1">
                  <Github size={16} className="text-purple-600 shrink-0" />
                  <span>github.com/surajbhan-3</span>
                </span>
              </div>
              <ArrowUpRight size={17} className="text-slate-400 group-hover:text-sky-600 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={`https://wa.me/${personal.phone.replace(/[^0-9]/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="py-5 flex items-center justify-between gap-4 group"
            >
              <div>
                <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block">
                  Phone & WhatsApp
                </span>
                <span className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors flex items-center gap-2 mt-1">
                  <Phone size={16} className="text-emerald-600 shrink-0" />
                  <span>{personal.phone}</span>
                </span>
              </div>
              <ArrowUpRight size={17} className="text-slate-400 group-hover:text-emerald-600 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Right Column: Minimalist Message Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-10 shadow-[0_12px_40px_rgba(15,23,42,0.06)] space-y-6">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                Send a Direct Message
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Fill in the details below to open a pre-filled direct message in your email client.
              </p>
            </div>

            {submitted && (
              <div className="p-4 rounded-xl bg-emerald-50 text-xs font-mono text-emerald-800 flex items-center gap-2">
                <Check size={16} className="text-emerald-600 shrink-0" />
                <span>Opening your email client to send to {personal.email}. Thank you!</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-xs font-mono text-slate-600 font-semibold block">
                    Your Name *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Alex Morgan"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-mono text-slate-600 font-semibold block">
                    Your Email *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. alex@company.com"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="subject" className="text-xs font-mono text-slate-600 font-semibold block">
                  Subject
                </label>
                <Input
                  id="subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g. Software Engineering Opportunity / Collaboration"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="text-xs font-mono text-slate-600 font-semibold block">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your team, role requirements, or project..."
                  className="w-full rounded-xl bg-slate-50 border border-slate-200/80 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/40 focus:bg-white transition-all resize-y"
                />
              </div>

              <Button type="submit" size="lg">
                <span>Compose Message</span>
                <Send size={14} />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
