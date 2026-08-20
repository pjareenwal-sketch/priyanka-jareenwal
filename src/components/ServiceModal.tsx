import React from 'react';
import {
  X,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Share2,
  CalendarCheck,
  Instagram,
  Facebook,
  PenTool,
  Palette,
  Compass,
  Megaphone,
  Search,
  Globe,
  Wrench,
  Users,
} from 'lucide-react';
import { ServiceItem } from '../types';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onSelectServiceForContact: (serviceTitle: string) => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({
  service,
  onClose,
  onSelectServiceForContact,
}) => {
  if (!service) return null;

  const renderIcon = (name: string) => {
    const props = { className: 'w-6 h-6' };
    switch (name) {
      case 'Share2':
        return <Share2 {...props} />;
      case 'CalendarCheck':
        return <CalendarCheck {...props} />;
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
      case 'Megaphone':
        return <Megaphone {...props} />;
      case 'Search':
        return <Search {...props} />;
      case 'Globe':
        return <Globe {...props} />;
      default:
        return <Sparkles {...props} />;
    }
  };

  return (
    <div
      id="service-detail-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-gradient-to-b from-[#0D1429] to-[#080D1E] border border-indigo-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="close-service-modal-btn"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-slate-300 hover:text-white bg-[#141D3B] hover:bg-[#1E2B56] border border-indigo-500/30 rounded-full transition-colors"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header with Icon & Category */}
        <div className="flex items-center gap-4">
          <div className="p-3.5 rounded-2xl bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 shadow-md shadow-indigo-600/20">
            {renderIcon(service.iconName)}
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-300 bg-[#141D3B] px-2.5 py-0.5 rounded-full border border-indigo-500/30">
              {service.category}
            </span>
            <h3 className="font-heading text-2xl font-bold text-white mt-1">
              {service.title}
            </h3>
          </div>
        </div>

        {/* Detailed Overview */}
        <div className="mt-6 space-y-4">
          <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
            {service.detailedOverview}
          </p>

          <div className="p-4 rounded-xl bg-[#111A36] border border-indigo-500/20 flex items-start gap-3">
            <Users className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-white uppercase tracking-wider">Best Suited For</div>
              <div className="text-xs text-slate-300 mt-0.5">{service.bestFor}</div>
            </div>
          </div>

          {/* Key Deliverables */}
          <div className="mt-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              What You Receive & Deliverables
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {service.deliverables.map((item, index) => (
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

          {/* Tools & Frameworks */}
          <div className="mt-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-2 flex items-center gap-1.5">
              <Wrench className="w-4 h-4 text-indigo-400" />
              Platforms & Tools Used
            </h4>
            <div className="flex flex-wrap gap-2">
              {service.tools.map((tool, index) => (
                <span
                  key={index}
                  className="px-3 py-1 text-xs font-medium text-slate-200 bg-[#121B38] rounded-lg border border-indigo-500/20"
                >
                  {tool}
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
            Close Overview
          </button>
          <button
            id="modal-request-service-btn"
            onClick={() => {
              onSelectServiceForContact(service.title);
              onClose();
            }}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 flex items-center justify-center gap-2 border border-indigo-400/30 transition-all"
          >
            <span>Inquire About {service.title}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
