import React from 'react';
import {
  Lightbulb,
  GraduationCap,
  Share2,
  HeartHandshake,
  MessageSquare,
  TrendingUp,
  Sparkles,
  Target,
  CheckCircle2,
} from 'lucide-react';
import { WHY_WORK_WITH_ME_DATA } from '../data/portfolioData';

export const WhyWorkWithMe: React.FC = () => {
  const getIcon = (name: string) => {
    const props = { className: 'w-5 h-5' };
    switch (name) {
      case 'Lightbulb':
        return <Lightbulb {...props} />;
      case 'GraduationCap':
        return <GraduationCap {...props} />;
      case 'Share2':
        return <Share2 {...props} />;
      case 'HeartHandshake':
        return <HeartHandshake {...props} />;
      case 'MessageSquareCheck':
      case 'MessageSquare':
        return <MessageSquare {...props} />;
      case 'TrendingUp':
        return <TrendingUp {...props} />;
      case 'Sparkles':
        return <Sparkles {...props} />;
      case 'Target':
        return <Target {...props} />;
      default:
        return <CheckCircle2 {...props} />;
    }
  };

  return (
    <section id="why-me" className="py-20 md:py-28 relative bg-[#060A17] border-t border-indigo-500/20">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-purple-900/15 blur-[150px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-600/15 blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0D1429] border border-indigo-500/30 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-3 shadow-md shadow-indigo-950/40">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>Value & Work Ethics</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Why Work With{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-300 to-blue-300">
              Priyanka Jareenwal?
            </span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base">
            Professionalism, fresh creative perspective, and an unwavering commitment to your brand’s digital growth.
          </p>
        </div>

        {/* 8 Features Grid */}
        <div
          id="why-work-with-me-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {WHY_WORK_WITH_ME_DATA.map((item) => (
            <div
              key={item.id}
              id={`why-card-${item.id}`}
              className="p-6 rounded-3xl bg-[#0D1429] border border-indigo-500/20 hover:border-purple-400/50 transition-all duration-300 flex flex-col justify-between group shadow-lg shadow-black/20 hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-2xl bg-indigo-600/15 text-indigo-300 border border-indigo-500/30 group-hover:bg-gradient-to-br group-hover:from-indigo-600 group-hover:to-purple-600 group-hover:text-white transition-all duration-300 shadow-sm">
                    {getIcon(item.iconName)}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-200 bg-[#111A36] px-2.5 py-0.5 rounded-full border border-indigo-500/30">
                    {item.badge}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-base text-white group-hover:text-indigo-200 transition-colors">
                  {item.title}
                </h3>

                <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center gap-1.5 text-[11px] text-indigo-300 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                <span>Dedicated Standard</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
