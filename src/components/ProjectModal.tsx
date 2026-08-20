import React from 'react';
import {
  X,
  Sparkles,
  CheckCircle2,
  Tag,
  Layers,
  ArrowRight,
  ExternalLink,
  Instagram,
  FileText,
  Palette,
  Globe,
  Search,
} from 'lucide-react';
import { PortfolioProject } from '../types';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onSelectProjectForContact: (projectName: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onSelectProjectForContact,
}) => {
  if (!project) return null;

  return (
    <div
      id="portfolio-project-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[#0D1429] border border-indigo-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="close-project-modal-btn"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-slate-300 hover:text-white bg-[#141D3B] hover:bg-[#1E2B56] border border-indigo-500/30 rounded-full transition-colors"
          aria-label="Close Project Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Category Pill */}
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-300 bg-[#141D3B] px-3 py-1 rounded-full border border-indigo-500/30">
            {project.serviceProvided}
          </span>
        </div>

        {/* Project Title */}
        <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white mt-2">
          {project.title}
        </h3>

        {/* Client Scope Notice */}
        <div className="mt-3 text-xs text-slate-300 font-medium flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
          <span>{project.clientType}</span>
        </div>

        {/* Mockup Preview Graphic */}
        <div className="mt-6 p-6 rounded-2xl bg-gradient-to-br from-[#060913] via-[#0E152C] to-[#060913] border border-indigo-500/20 flex flex-col items-center justify-center text-center relative overflow-hidden shadow-inner">
          <div className="w-16 h-16 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-300 mb-3 shadow-md shadow-indigo-600/20">
            {project.category === 'social-media' && <Instagram className="w-8 h-8" />}
            {project.category === 'content-creation' && <FileText className="w-8 h-8" />}
            {project.category === 'canva-designs' && <Palette className="w-8 h-8" />}
            {project.category === 'digital-marketing' && <Globe className="w-8 h-8" />}
            {project.category === 'seo' && <Search className="w-8 h-8" />}
          </div>
          <div className="font-heading font-bold text-base text-white">
            {project.title} — Visual & Strategy Package
          </div>
          <div className="text-xs text-slate-300 max-w-md mt-1">
            Custom Canva design assets, structured post schedules & campaign copy ready for commercial rollout.
          </div>
        </div>

        {/* Full Overview */}
        <div className="mt-6 space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
            Concept & Strategic Approach
          </h4>
          <p className="text-slate-200 text-sm leading-relaxed">
            {project.fullOverview}
          </p>

          {/* Key Deliverables */}
          <div className="mt-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              Project Deliverables & Assets
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.deliverables.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-2.5 p-3 rounded-xl bg-[#111A36] border border-indigo-500/20"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-200">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tags */}
          <div className="mt-4 pt-3 border-t border-slate-800/80">
            <div className="text-xs text-slate-300 mb-2 font-medium">Keywords & Focus Areas:</div>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-2.5 py-1 text-[11px] font-medium text-slate-200 bg-[#121B38] rounded-md border border-indigo-500/20 flex items-center gap-1"
                >
                  <Tag className="w-3 h-3 text-indigo-400" />
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-8 pt-5 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#131C38] hover:bg-[#1D2A54] border border-indigo-500/30 text-slate-200 text-xs font-semibold transition-colors"
          >
            Close Preview
          </button>
          <button
            id="modal-request-similar-project-btn"
            onClick={() => {
              onSelectProjectForContact(project.title);
              onClose();
            }}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 flex items-center justify-center gap-2 border border-indigo-400/30 transition-all"
          >
            <span>Request Similar Campaign</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
