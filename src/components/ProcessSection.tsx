import React from 'react';
import {
  Search,
  Compass,
  Palette,
  TrendingUp,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Layers,
} from 'lucide-react';
import { PROCESS_STEPS } from '../data/portfolioData';

export const ProcessSection: React.FC = () => {
  const getStepIcon = (name: string) => {
    const props = { className: 'w-6 h-6' };
    switch (name) {
      case 'Search':
        return <Search {...props} />;
      case 'Compass':
        return <Compass {...props} />;
      case 'Palette':
        return <Palette {...props} />;
      case 'TrendingUp':
        return <TrendingUp {...props} />;
      default:
        return <Layers {...props} />;
    }
  };

  return (
    <section id="process" className="py-20 md:py-28 relative bg-[#060913]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0D1429] border border-indigo-500/30 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-3 shadow-md shadow-indigo-950/40">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>Structured Methodology</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            A Clear 4-Step Road to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-300 to-blue-300">
              Sustainable Growth
            </span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base">
            Every project follows an organized, transparent framework ensuring every post and design serves a concrete business goal.
          </p>
        </div>

        {/* 4 Process Cards */}
        <div
          id="process-steps-container"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative"
        >
          {PROCESS_STEPS.map((step, index) => (
            <div
              key={step.stepNumber}
              id={`process-step-${step.stepNumber}`}
              className="relative p-6 sm:p-7 rounded-3xl bg-[#0D1429] border border-indigo-500/20 hover:border-purple-400/50 transition-all duration-300 flex flex-col justify-between group shadow-xl shadow-black/20 hover:-translate-y-1"
            >
              {/* Header Number & Icon */}
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-3xl font-extrabold text-indigo-400/80 group-hover:text-indigo-300 transition-colors">
                    {step.stepNumber}
                  </span>
                  <div className="p-3 rounded-2xl bg-indigo-600/15 text-indigo-300 border border-indigo-500/30 group-hover:bg-gradient-to-br group-hover:from-indigo-600 group-hover:to-purple-600 group-hover:text-white transition-all duration-200 shadow-sm">
                    {getStepIcon(step.iconName)}
                  </div>
                </div>

                {/* Title & Tagline */}
                <h3 className="font-heading text-xl font-bold text-white group-hover:text-indigo-200 transition-colors">
                  {step.title}
                </h3>
                <div className="text-xs font-semibold text-indigo-300 mt-1 mb-3">
                  {step.tagline}
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                  {step.description}
                </p>

                {/* Activities list */}
                <div className="space-y-2 pt-3 border-t border-slate-800/80">
                  {step.activities.map((act, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                      <span>{act}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Step Deliverable Badge */}
              <div className="mt-6 pt-3 border-t border-slate-800/80">
                <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
                  Deliverable
                </div>
                <div className="text-xs font-semibold text-indigo-200 mt-0.5">
                  {step.deliverable}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
