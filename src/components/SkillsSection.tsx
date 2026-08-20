import React, { useState } from 'react';
import {
  Share2,
  Instagram,
  Facebook,
  PenTool,
  Palette,
  Compass,
  Search,
  Globe,
  Megaphone,
  Sparkles,
  Layers,
  Wrench,
  CheckCircle,
  Camera,
  BarChart3,
  Smartphone,
  TrendingUp,
} from 'lucide-react';
import { SKILLS_DATA } from '../data/portfolioData';

export const SkillsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Social Media' | 'Design & Content' | 'Strategy & Growth' | 'Marketing & SEO'>('All');

  const categories = ['All', 'Social Media', 'Design & Content', 'Strategy & Growth', 'Marketing & SEO'] as const;

  const filteredSkills = activeFilter === 'All'
    ? SKILLS_DATA
    : SKILLS_DATA.filter((s) => s.category === activeFilter);

  const getSkillIcon = (name: string) => {
    const props = { className: 'w-5 h-5' };
    switch (name) {
      case 'Share2':
        return <Share2 {...props} />;
      case 'Instagram':
        return <Instagram {...props} />;
      case 'Facebook':
        return <Facebook {...props} />;
      case 'PenTool':
        return <PenTool {...props} />;
      case 'Palette':
        return <Palette {...props} />;
      case 'Compass':
        return <Compass {...props} />;
      case 'Search':
        return <Search {...props} />;
      case 'Globe':
        return <Globe {...props} />;
      case 'Megaphone':
        return <Megaphone {...props} />;
      default:
        return <Sparkles {...props} />;
    }
  };

  const toolsList = [
    {
      name: 'Canva Pro',
      tag: 'Visual Design & Layouts',
      icon: <Palette className="w-5 h-5 text-purple-400" />,
      glowColor: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
    },
    {
      name: 'Meta Business Suite',
      tag: 'Page & Ad Management',
      icon: <Smartphone className="w-5 h-5 text-blue-400" />,
      glowColor: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    },
    {
      name: 'Instagram Creator Studio',
      tag: 'Analytics & Reels Hooks',
      icon: <Camera className="w-5 h-5 text-pink-400" />,
      glowColor: 'bg-pink-500/20 text-pink-300 border-pink-500/30',
    },
    {
      name: 'Google Search Console',
      tag: 'SEO & Search Queries',
      icon: <Search className="w-5 h-5 text-indigo-400" />,
      glowColor: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
    },
    {
      name: 'Google Keyword Planner',
      tag: 'Keyword Opportunities',
      icon: <BarChart3 className="w-5 h-5 text-cyan-400" />,
      glowColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
    },
    {
      name: 'Copywriting Frameworks',
      tag: 'AIDA & PAS Formulas',
      icon: <PenTool className="w-5 h-5 text-violet-400" />,
      glowColor: 'bg-violet-500/20 text-violet-300 border-violet-500/30',
    },
  ];

  return (
    <section id="skills" className="py-20 md:py-28 relative bg-[#070B16] border-t border-indigo-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0D1429] border border-indigo-500/30 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-3 shadow-md shadow-indigo-950/40">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>Core Competencies & Capabilities</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Practical Skills &{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-300 to-blue-300">
              Tool Proficiencies
            </span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base">
            Grounded in practical execution, regular training, and hands-on digital campaign workflows.
          </p>

          {/* Filter Tabs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                id={`skill-filter-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all ${
                  activeFilter === cat
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-600/30 border border-indigo-400/40'
                    : 'bg-[#0D1429] text-slate-300 hover:text-white hover:bg-[#131C38] border border-indigo-500/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Cards Grid */}
        <div
          id="skills-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {filteredSkills.map((skill) => (
            <div
              key={skill.id}
              id={`skill-item-${skill.id}`}
              className="p-5 sm:p-6 rounded-2xl bg-[#0D1429] border border-indigo-500/20 hover:border-purple-500/40 transition-all duration-200 group flex flex-col justify-between shadow-lg shadow-black/20"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="p-2.5 rounded-xl bg-indigo-600/15 border border-indigo-500/30 text-indigo-300 group-hover:bg-gradient-to-br group-hover:from-indigo-600 group-hover:to-purple-600 group-hover:text-white transition-all duration-300 shadow-sm">
                    {getSkillIcon(skill.iconName)}
                  </div>
                  <span className="text-[11px] font-mono text-indigo-200 font-semibold bg-[#111A36] px-2.5 py-0.5 rounded-full border border-indigo-500/30">
                    {skill.category}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-base text-white mt-4 group-hover:text-indigo-200 transition-colors">
                  {skill.name}
                </h3>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  {skill.highlightText}
                </p>
              </div>

              {/* Progress Indicator */}
              <div className="mt-5 pt-3 border-t border-slate-800/80">
                <div className="flex items-center justify-between text-[11px] text-slate-300 mb-1.5">
                  <span className="font-medium">Practical Proficiency</span>
                  <span className="text-indigo-300 font-bold">{skill.levelPercentage}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#080D1C] overflow-hidden border border-indigo-500/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-400 shadow-sm"
                    style={{ width: `${skill.levelPercentage}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tools & Platforms Banner */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-[#0F172E] to-[#080D1A] border border-indigo-500/30 shadow-2xl">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-300 mb-5">
            <Wrench className="w-4 h-4 text-indigo-400" />
            <span>Digital Marketing Tool Stack</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {toolsList.map((tool, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-[#0B1124] border border-indigo-500/20 hover:border-purple-400/40 hover:bg-[#101730] transition-all flex flex-col items-start group shadow-md"
              >
                <div className={`p-2.5 rounded-xl border mb-3 group-hover:scale-105 transition-transform ${tool.glowColor}`}>
                  {tool.icon}
                </div>
                <div className="text-xs font-bold text-white group-hover:text-indigo-200 transition-colors">{tool.name}</div>
                <div className="text-[10px] text-slate-400 mt-0.5 leading-tight">{tool.tag}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
