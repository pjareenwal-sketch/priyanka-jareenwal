import React, { useState } from 'react';
import {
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
  Sparkles,
  ArrowRight,
  ChevronRight,
  Layers,
} from 'lucide-react';
import { SERVICES_DATA } from '../data/portfolioData';
import { ServiceItem } from '../types';
import { ServiceModal } from './ServiceModal';

interface ServicesSectionProps {
  onSelectServiceForContact: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceForContact,
}) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const getServiceIcon = (name: string) => {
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
        return <Layers {...props} />;
    }
  };

  return (
    <section id="services" className="py-20 md:py-28 relative bg-[#060913]">
      {/* Background glow */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-purple-600/15 blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-blue-600/15 blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0D1429] border border-indigo-500/30 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-3 shadow-md shadow-indigo-950/40">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>Tailored Digital Solutions</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Services Designed to Elevate Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-300 to-blue-300">
              Online Footprint
            </span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base">
            From strategic Instagram curation to high-converting Canva creatives and foundational SEO, explore my specialized offerings.
          </p>
        </div>

        {/* 10 Services Grid */}
        <div
          id="services-cards-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SERVICES_DATA.map((service, index) => {
            const isSpecial = index === 0 || index === 5;
            return (
              <div
                key={service.id}
                id={`service-card-${service.id}`}
                className={`group relative p-6 sm:p-7 rounded-3xl bg-[#0D1429] border transition-all duration-300 flex flex-col justify-between hover:translate-y-[-3px] ${
                  isSpecial
                    ? 'border-indigo-500/40 shadow-xl shadow-indigo-950/40 hover:border-purple-400/60'
                    : 'border-indigo-500/20 hover:border-indigo-500/40 shadow-lg shadow-black/20'
                }`}
              >
                {/* Top Accent Pill */}
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="p-3 rounded-2xl bg-indigo-600/15 text-indigo-300 border border-indigo-500/30 group-hover:scale-105 group-hover:bg-gradient-to-br group-hover:from-indigo-600 group-hover:to-purple-600 group-hover:text-white transition-all duration-300 shadow-sm">
                      {getServiceIcon(service.iconName)}
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-200 bg-[#111A36] px-3 py-1 rounded-full border border-indigo-500/30">
                      {service.category}
                    </span>
                  </div>

                  {/* Title & Short Description */}
                  <h3 className="font-heading text-xl font-bold text-white group-hover:text-indigo-200 transition-colors">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {service.shortDescription}
                  </p>

                  {/* Mini Deliverables Preview */}
                  <div className="mt-4 pt-3 border-t border-slate-800/80 space-y-1.5">
                    {service.deliverables.slice(0, 2).map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-[11px] text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                        <span className="line-clamp-1">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Actions: Learn More & Quick Inquiry */}
                <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between gap-2">
                  <button
                    id={`learn-more-btn-${service.id}`}
                    onClick={() => setSelectedService(service)}
                    className="text-xs font-semibold text-indigo-300 hover:text-white flex items-center gap-1 group/btn transition-colors"
                  >
                    <span>Learn More</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform text-indigo-400" />
                  </button>

                  <button
                    id={`quick-select-service-${service.id}`}
                    onClick={() => onSelectServiceForContact(service.title)}
                    className="p-2 text-slate-300 hover:text-white bg-[#131C38] hover:bg-gradient-to-r hover:from-indigo-600 hover:to-purple-600 border border-indigo-500/30 rounded-xl transition-all shadow-sm"
                    title={`Inquire about ${service.title}`}
                    aria-label={`Inquire about ${service.title}`}
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Helper Bar */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-[#0D1429] via-[#111A36] to-[#0D1429] border border-indigo-500/30 text-center flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
          <div className="text-left">
            <h4 className="text-sm font-bold text-white">Need a customized social media package?</h4>
            <p className="text-xs text-slate-300 mt-0.5">
              Combine multiple services (like Canva design + Instagram management) for your unique brand needs.
            </p>
          </div>
          <a
            href="#contact"
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs shadow-md shadow-indigo-600/30 whitespace-nowrap transition-all border border-indigo-400/30"
          >
            Request Custom Scope &rarr;
          </a>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedService && (
        <ServiceModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
          onSelectServiceForContact={onSelectServiceForContact}
        />
      )}
    </section>
  );
};
