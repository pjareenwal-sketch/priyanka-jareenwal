import React, { useState } from 'react';
import {
  X,
  Sparkles,
  Check,
  ArrowRight,
  Calculator,
  Send,
  Instagram,
  Palette,
  Share2,
  Search,
} from 'lucide-react';

interface QuickInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyScope: (scopeSummary: string, selectedServicesList: string[]) => void;
}

export const QuickInquiryModal: React.FC<QuickInquiryModalProps> = ({
  isOpen,
  onClose,
  onApplyScope,
}) => {
  const [selectedNeeds, setSelectedNeeds] = useState<string[]>([
    'Instagram Marketing & Grid Aesthetic',
  ]);
  const [targetPlatform, setTargetPlatform] = useState<string>('Instagram & Facebook');
  const [projectGoal, setProjectGoal] = useState<string>('Increase Brand Awareness & Engagement');

  if (!isOpen) return null;

  const availableNeeds = [
    { id: 'ig', label: 'Instagram Marketing & Grid Aesthetic', category: 'Social Media' },
    { id: 'canva', label: 'Canva Social Media Design (Carousels & Posts)', category: 'Design' },
    { id: 'smm', label: 'Social Media Management & Posting', category: 'Management' },
    { id: 'fb', label: 'Facebook Page Setup & Community Growth', category: 'Social Media' },
    { id: 'content', label: 'Copywriting & Content Ideation Bank', category: 'Content' },
    { id: 'seo', label: 'Basic SEO & Search Engine Optimization', category: 'SEO' },
    { id: 'promo', label: 'Special Launch / Promotional Campaign', category: 'Marketing' },
  ];

  const toggleNeed = (label: string) => {
    if (selectedNeeds.includes(label)) {
      setSelectedNeeds(selectedNeeds.filter((n) => n !== label));
    } else {
      setSelectedNeeds([...selectedNeeds, label]);
    }
  };

  const handleTransferToContact = () => {
    const summary = `Hi Priyanka, I would like to discuss a project with the following scope:\n- Target Platforms: ${targetPlatform}\n- Primary Goal: ${projectGoal}\n- Desired Services: ${
      selectedNeeds.length > 0 ? selectedNeeds.join(', ') : 'General Digital Marketing'
    }`;
    onApplyScope(summary, selectedNeeds);
    onClose();
  };

  return (
    <div
      id="quick-inquiry-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl bg-gradient-to-b from-[#0D1429] to-[#080D1E] border border-indigo-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-slate-300 hover:text-white bg-[#131C38] hover:bg-[#1D2A54] rounded-full transition-colors border border-indigo-500/30"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-indigo-600/20 text-indigo-300 border border-indigo-500/30">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-300">
              Interactive Scope Builder
            </span>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-white">
              Customize Your Project Requirements
            </h3>
          </div>
        </div>

        <p className="text-xs text-slate-300 mt-3 leading-relaxed">
          Select what your brand needs right now, and let’s construct a tailored proposal for your goals.
        </p>

        {/* Goal Selector */}
        <div className="mt-5 space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              1. What is your primary marketing goal?
            </label>
            <select
              value={projectGoal}
              onChange={(e) => setProjectGoal(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#111A36] border border-indigo-500/30 text-white text-xs focus:outline-none focus:border-indigo-400"
            >
              <option value="Increase Brand Awareness & Engagement" className="bg-[#0D1429] text-white">Increase Brand Awareness & Engagement</option>
              <option value="Build a Cohesive & Professional Social Feed" className="bg-[#0D1429] text-white">Build a Cohesive & Professional Social Feed</option>
              <option value="Launch a New Product or Seasonal Promotion" className="bg-[#0D1429] text-white">Launch a New Product or Seasonal Promotion</option>
              <option value="Establish Long-Term Social Media Consistency" className="bg-[#0D1429] text-white">Establish Long-Term Social Media Consistency</option>
              <option value="Explore Full-Time or Freelance Project Partnership" className="bg-[#0D1429] text-white">Explore Full-Time or Freelance Project Partnership</option>
            </select>
          </div>

          {/* Service Checklist */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
              2. Select the services you need:
            </label>
            <div className="space-y-2">
              {availableNeeds.map((need) => {
                const isSelected = selectedNeeds.includes(need.label);
                return (
                  <div
                    key={need.id}
                    onClick={() => toggleNeed(need.label)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between text-xs ${
                      isSelected
                        ? 'bg-[#152044] border-indigo-500/80 text-white font-medium shadow-sm'
                        : 'bg-[#101730] border-indigo-500/20 text-slate-300 hover:border-indigo-500/40'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-4 h-4 rounded-md flex items-center justify-center border ${
                          isSelected
                            ? 'bg-indigo-600 border-indigo-400 text-white'
                            : 'border-slate-500'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3" />}
                      </div>
                      <span>{need.label}</span>
                    </div>
                    <span className="text-[10px] text-indigo-200 bg-[#161F3D] px-2 py-0.5 rounded border border-indigo-500/20">
                      {need.category}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-7 pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white"
          >
            Cancel
          </button>
          <button
            id="apply-scope-to-form-btn"
            onClick={handleTransferToContact}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 border border-indigo-400/30"
          >
            <span>Proceed with this Scope &rarr;</span>
          </button>
        </div>
      </div>
    </div>
  );
};
