import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  Eye,
  Instagram,
  Layers,
  Palette,
  FileText,
  Globe,
  Search,
  CheckCircle2,
} from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../data/portfolioData';
import { PortfolioProject, ProjectCategory } from '../types';
import { ProjectModal } from './ProjectModal';

interface PortfolioSectionProps {
  onSelectProjectForContact: (projectName: string) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  onSelectProjectForContact,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all');
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);

  const categories: { label: string; value: ProjectCategory }[] = [
    { label: 'All Projects', value: 'all' },
    { label: 'Social Media', value: 'social-media' },
    { label: 'Content Creation', value: 'content-creation' },
    { label: 'Canva Designs', value: 'canva-designs' },
    { label: 'Digital Marketing', value: 'digital-marketing' },
    { label: 'SEO', value: 'seo' },
  ];

  const filteredProjects =
    selectedCategory === 'all'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === selectedCategory);

  const renderVisualCardGraphic = (project: PortfolioProject) => {
    switch (project.category) {
      case 'social-media':
        return (
          <div className="w-full h-44 rounded-2xl bg-gradient-to-br from-purple-950/60 via-slate-900 to-indigo-950/60 p-4 flex flex-col justify-between border border-purple-500/20 relative overflow-hidden group-hover:border-purple-500/40 transition-all">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-pink-500 to-indigo-500 flex items-center justify-center text-white text-xs">
                  <Instagram className="w-4 h-4" />
                </div>
                <span className="text-[11px] font-semibold text-slate-300">@brand.official</span>
              </div>
              <span className="text-[10px] font-mono text-purple-300 bg-purple-950/70 px-2 py-0.5 rounded border border-purple-500/30">
                Grid System
              </span>
            </div>
            {/* 3-column feed mini-preview */}
            <div className="grid grid-cols-3 gap-2 my-auto">
              <div className="h-14 rounded-lg bg-indigo-900/40 border border-indigo-700/30 flex items-center justify-center text-[10px] text-indigo-300 font-medium p-1 text-center">
                Visual Hook
              </div>
              <div className="h-14 rounded-lg bg-purple-900/40 border border-purple-700/30 flex items-center justify-center text-[10px] text-purple-300 font-medium p-1 text-center">
                Value Carousel
              </div>
              <div className="h-14 rounded-lg bg-pink-900/40 border border-pink-700/30 flex items-center justify-center text-[10px] text-pink-300 font-medium p-1 text-center">
                Product Post
              </div>
            </div>
            <div className="text-[10px] text-slate-400 flex items-center justify-between">
              <span>Cohesive Aesthetic</span>
              <span className="text-emerald-400 font-medium">Ready for Posting</span>
            </div>
          </div>
        );

      case 'content-creation':
        return (
          <div className="w-full h-44 rounded-2xl bg-gradient-to-br from-blue-950/60 via-slate-900 to-indigo-950/60 p-4 flex flex-col justify-between border border-blue-500/20 relative overflow-hidden group-hover:border-blue-500/40 transition-all">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-blue-600/30 flex items-center justify-center text-blue-400">
                  <FileText className="w-4 h-4" />
                </div>
                <span className="text-[11px] font-semibold text-slate-300">Carousel Micro-Learning</span>
              </div>
              <span className="text-[10px] text-blue-300 bg-blue-950/70 px-2 py-0.5 rounded border border-blue-500/30">
                Slide 01/07
              </span>
            </div>
            <div className="my-auto p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-left">
              <div className="text-xs font-bold text-white">5 High-Impact Content Frameworks</div>
              <div className="text-[10px] text-slate-400 mt-1">Swipe &rarr; How to structure posts that educate and convert.</div>
            </div>
            <div className="text-[10px] text-slate-400 flex items-center justify-between">
              <span>Save & Share Focused</span>
              <span className="text-indigo-400 font-medium">Educational</span>
            </div>
          </div>
        );

      case 'canva-designs':
        return (
          <div className="w-full h-44 rounded-2xl bg-gradient-to-br from-pink-950/60 via-slate-900 to-rose-950/60 p-4 flex flex-col justify-between border border-pink-500/20 relative overflow-hidden group-hover:border-pink-500/40 transition-all">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-pink-600/30 flex items-center justify-center text-pink-400">
                  <Palette className="w-4 h-4" />
                </div>
                <span className="text-[11px] font-semibold text-slate-300">Canva Design Kit</span>
              </div>
              <span className="text-[10px] text-pink-300 bg-pink-950/70 px-2 py-0.5 rounded border border-pink-500/30">
                Brand Colors
              </span>
            </div>
            <div className="my-auto grid grid-cols-2 gap-2">
              <div className="p-2 rounded-lg bg-pink-900/30 border border-pink-500/30 text-center">
                <span className="text-[11px] font-bold text-pink-200">PROMO 30% OFF</span>
                <span className="block text-[9px] text-slate-300">Visual Layout</span>
              </div>
              <div className="p-2 rounded-lg bg-rose-900/30 border border-rose-500/30 text-center">
                <span className="text-[11px] font-bold text-rose-200">NEW ARRIVAL</span>
                <span className="block text-[9px] text-slate-300">Flyer Format</span>
              </div>
            </div>
            <div className="text-[10px] text-slate-400 flex items-center justify-between">
              <span>High Contrast Typography</span>
              <span className="text-rose-400 font-medium">1080x1080px</span>
            </div>
          </div>
        );

      case 'digital-marketing':
        return (
          <div className="w-full h-44 rounded-2xl bg-gradient-to-br from-indigo-950/60 via-slate-900 to-cyan-950/60 p-4 flex flex-col justify-between border border-indigo-500/20 relative overflow-hidden group-hover:border-indigo-500/40 transition-all">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-indigo-600/30 flex items-center justify-center text-indigo-400">
                  <Globe className="w-4 h-4" />
                </div>
                <span className="text-[11px] font-semibold text-slate-300">Omni-Channel Blueprint</span>
              </div>
              <span className="text-[10px] text-cyan-300 bg-cyan-950/70 px-2 py-0.5 rounded border border-cyan-500/30">
                4-Week Cycle
              </span>
            </div>
            <div className="my-auto p-2 rounded-xl bg-slate-900/90 border border-slate-800 text-left space-y-1">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-300">Phase 1: Teaser Hype</span>
                <span className="text-indigo-400">Week 1</span>
              </div>
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-300">Phase 2: Official Launch</span>
                <span className="text-cyan-400">Week 2-3</span>
              </div>
            </div>
            <div className="text-[10px] text-slate-400 flex items-center justify-between">
              <span>Synchronized Messaging</span>
              <span className="text-indigo-400 font-medium">Multi-Platform</span>
            </div>
          </div>
        );

      case 'seo':
      default:
        return (
          <div className="w-full h-44 rounded-2xl bg-gradient-to-br from-emerald-950/60 via-slate-900 to-teal-950/60 p-4 flex flex-col justify-between border border-emerald-500/20 relative overflow-hidden group-hover:border-emerald-500/40 transition-all">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-emerald-600/30 flex items-center justify-center text-emerald-400">
                  <Search className="w-4 h-4" />
                </div>
                <span className="text-[11px] font-semibold text-slate-300">Search Engine Basics</span>
              </div>
              <span className="text-[10px] text-emerald-300 bg-emerald-950/70 px-2 py-0.5 rounded border border-emerald-500/30">
                On-Page Audit
              </span>
            </div>
            <div className="my-auto p-2 rounded-xl bg-slate-900/90 border border-slate-800 text-left space-y-1 text-[11px]">
              <div className="text-emerald-300 font-medium">&lt;title&gt; High Intent Keyword | Brand &lt;/title&gt;</div>
              <div className="text-slate-400 text-[10px]">&lt;meta description&gt; Optimized description... &lt;/meta&gt;</div>
            </div>
            <div className="text-[10px] text-slate-400 flex items-center justify-between">
              <span>Local Search Visibility</span>
              <span className="text-emerald-400 font-medium">Meta Tags</span>
            </div>
          </div>
        );
    }
  };

  return (
    <section id="portfolio" className="py-20 md:py-28 relative bg-[#070B18] border-t border-indigo-500/20">
      {/* Background glow */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-purple-600/15 blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-blue-600/15 blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0D1429] border border-indigo-500/30 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-3 shadow-md shadow-indigo-950/40">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>Curated Portfolio</span>
          </div>
          {/* Requested Exact Title */}
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Selected Work
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base">
            Explore concept showcases and strategic marketing frameworks covering social media grids, carousel content, Canva creatives, and SEO fundamentals.
          </p>

          {/* Category Filter Pills */}
          <div
            id="portfolio-category-filters"
            className="mt-8 flex flex-wrap items-center justify-center gap-2"
          >
            {categories.map((cat) => (
              <button
                key={cat.value}
                id={`portfolio-cat-${cat.value}`}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${
                  selectedCategory === cat.value
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-600/40 border border-indigo-400/40'
                    : 'bg-[#0D1429] text-slate-300 hover:text-white hover:bg-[#131C38] border border-indigo-500/20'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div
          id="portfolio-projects-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              id={`portfolio-card-${project.id}`}
              className="group relative p-5 sm:p-6 rounded-3xl bg-[#0D1429] border border-indigo-500/20 hover:border-purple-400/50 shadow-xl shadow-black/20 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
            >
              <div>
                {/* Visual Placeholder Graphic */}
                <div className="mb-4">
                  {renderVisualCardGraphic(project)}
                </div>

                {/* Service Provided Tag */}
                <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-300 bg-[#111A36] px-2.5 py-1 rounded-md border border-indigo-500/30 inline-block mb-2.5">
                  {project.serviceProvided}
                </span>

                {/* Project Name */}
                <h3 className="font-heading text-lg sm:text-xl font-bold text-white group-hover:text-indigo-200 transition-colors">
                  {project.title}
                </h3>

                {/* Short Description */}
                <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {project.shortDescription}
                </p>

                {/* Tags */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 3).map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-medium text-indigo-200 bg-[#101730] px-2 py-0.5 rounded border border-indigo-500/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button: View Project */}
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <button
                  id={`view-project-btn-${project.id}`}
                  onClick={() => setActiveProject(project)}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#131C38] hover:bg-gradient-to-r hover:from-indigo-600 hover:to-purple-600 text-slate-200 hover:text-white text-xs font-semibold tracking-wide border border-indigo-500/30 hover:border-transparent transition-all flex items-center justify-center gap-2 shadow-sm"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Project</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Transparent Note */}
        <div className="mt-12 text-center text-xs text-slate-300 max-w-xl mx-auto bg-[#0D1429] p-4 rounded-2xl border border-indigo-500/25 shadow-lg">
          <p>
            <strong className="text-white">Portfolio Transparency Notice:</strong> Showcases concept frameworks, Canva layouts, and campaign structures produced during practical training. All designs are ready to be tailored to your real business niche.
          </p>
        </div>
      </div>

      {/* Project Detail Modal */}
      {activeProject && (
        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
          onSelectProjectForContact={onSelectProjectForContact}
        />
      )}
    </section>
  );
};
