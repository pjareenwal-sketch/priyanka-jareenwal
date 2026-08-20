import React from 'react';
import { ArrowRight, Sparkles, Send, MessageCircle, Mail } from 'lucide-react';

interface CtaSectionProps {
  onCtaClick: () => void;
}

export const CtaSection: React.FC<CtaSectionProps> = ({ onCtaClick }) => {
  return (
    <section id="cta-banner" className="py-16 md:py-24 relative overflow-hidden bg-[#060913]">
      {/* Background glow banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-[#0D1429] via-[#121936] to-[#0D1429] p-8 sm:p-12 md:p-16 border border-indigo-500/30 shadow-2xl shadow-black/40 overflow-hidden text-center flex flex-col items-center">
          {/* Ambient light circles inside card */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-purple-600/20 blur-[110px] pointer-events-none -z-10" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-600/20 blur-[110px] pointer-events-none -z-10" />

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#151E3D] border border-indigo-400/40 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-4 shadow-md shadow-indigo-950/50">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>Open for Collaborations & Freelance Work</span>
          </div>

          {/* Exact Headline */}
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight max-w-2xl leading-tight">
            Ready to Grow Your Online Presence?
          </h2>

          {/* Exact Subheadline */}
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
            Let&apos;s discuss your business, social media or digital marketing goals.
          </p>

          {/* CTA Action */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              id="cta-lets-work-together-btn"
              onClick={onCtaClick}
              className="group px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 hover:from-indigo-500 hover:to-purple-500 text-white font-extrabold text-sm tracking-wide shadow-xl shadow-indigo-600/40 hover:shadow-purple-600/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-3 border border-indigo-400/40"
            >
              <Send className="w-4 h-4 text-white" />
              <span>Let&apos;s Work Together</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Trust note */}
          <div className="mt-6 text-xs text-slate-300 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span>Fast response time &bull; Dedicated to quality & results</span>
          </div>
        </div>
      </div>
    </section>
  );
};
