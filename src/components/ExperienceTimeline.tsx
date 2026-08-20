import React from 'react';
import {
  Award,
  GraduationCap,
  Target,
  Sparkles,
  CheckCircle2,
  Calendar,
  Building2,
  BookOpen,
} from 'lucide-react';
import { EXPERIENCE_TIMELINE } from '../data/portfolioData';

export const ExperienceTimeline: React.FC = () => {
  const getTypeIcon = (type: 'training' | 'course' | 'degree') => {
    switch (type) {
      case 'training':
        return <Award className="w-5 h-5 text-indigo-400" />;
      case 'course':
        return <BookOpen className="w-5 h-5 text-purple-400" />;
      case 'degree':
        return <GraduationCap className="w-5 h-5 text-blue-400" />;
    }
  };

  return (
    <section id="experience" className="py-20 md:py-28 relative bg-[#060913] border-t border-indigo-500/20">
      {/* Glow background */}
      <div className="absolute top-1/2 left-10 w-80 h-80 bg-purple-600/15 blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0D1429] border border-indigo-500/30 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-3 shadow-md shadow-indigo-950/40">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>Academic & Practical Journey</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Experience &{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-300 to-blue-300">
              Training Timeline
            </span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base">
            A verified progression of commerce education, professional institute certification, and 4 months of practical digital marketing training.
          </p>
        </div>

        {/* Timeline Visual Container */}
        <div className="max-w-4xl mx-auto">
          <div className="relative border-l-2 border-indigo-500/30 ml-4 sm:ml-8 space-y-10 pl-6 sm:pl-10">
            {EXPERIENCE_TIMELINE.map((item, index) => (
              <div
                key={item.id}
                id={`timeline-item-${item.id}`}
                className="relative group"
              >
                {/* Node Dot */}
                <div className="absolute -left-[35px] sm:-left-[51px] top-1.5 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#0D1429] border-2 border-indigo-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/30 group-hover:scale-110 group-hover:bg-gradient-to-r group-hover:from-indigo-600 group-hover:to-purple-600 transition-all duration-200">
                  {getTypeIcon(item.type)}
                </div>

                {/* Content Card */}
                <div className="p-6 sm:p-7 rounded-3xl bg-[#0D1429] border border-indigo-500/20 hover:border-purple-400/50 shadow-xl shadow-black/20 transition-all duration-300">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-300 bg-[#111A36] px-3 py-1 rounded-full border border-indigo-500/30">
                      {item.institution}
                    </span>
                    <span className="flex items-center gap-1 text-xs font-semibold text-emerald-300 bg-emerald-950/70 px-3 py-1 rounded-full border border-emerald-500/40">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {item.durationOrStatus}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-bold text-white group-hover:text-indigo-200 transition-colors">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Highlights */}
                  <div className="mt-4 pt-3 border-t border-slate-800/80">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                      Key Competencies Learned:
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {item.highlights.map((highlight, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
