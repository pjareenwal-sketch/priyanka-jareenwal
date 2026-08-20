import React from 'react';
import {
  GraduationCap,
  Award,
  Sparkles,
  Target,
  Compass,
  CheckCircle2,
  Heart,
  TrendingUp,
  FileText,
  Mail,
} from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';

interface AboutSectionProps {
  onContactClick: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onContactClick }) => {
  return (
    <section id="about" className="py-20 md:py-28 relative bg-[#060A17] border-t border-b border-indigo-500/20">
      {/* Subtle glow background */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-purple-600/15 blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-blue-600/15 blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0D1429] border border-indigo-500/30 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-3 shadow-md shadow-indigo-950/40">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>About Priyanka Jareenwal</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Strategic Marketing Driven by{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-300 to-blue-300">
              Creativity & Commerce
            </span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base">
            Bridging analytical business education with hands-on digital and social media marketing skills.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Narrative Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-7 sm:p-8 rounded-3xl bg-[#0D1429] border border-indigo-500/25 shadow-xl space-y-5">
              <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
                <span className="w-2.5 h-7 rounded-full bg-gradient-to-b from-indigo-500 to-purple-500"></span>
                Professional Background & Passion
              </h3>

              <div className="space-y-4 text-slate-200 text-base leading-relaxed">
                <p className="font-medium text-white bg-[#101730] p-4 rounded-xl border-l-4 border-indigo-500 border border-indigo-500/20">
                  &ldquo;{PROFILE_INFO.aboutShort}&rdquo;
                </p>

                <p className="text-slate-300">
                  {PROFILE_INFO.aboutSecondary}
                </p>

                <p className="text-sm text-slate-300 leading-relaxed">
                  Combining my Bachelor of Commerce (B.Com) analytical thinking with practical training in digital marketing allows me to look at campaigns through both a creative lens and a commercial return perspective. I understand that social media isn’t merely about vanity likes—it is about positioning your brand as a trusted authority, engaging ideal prospects, and driving tangible inquiries.
                </p>
              </div>

              {/* Core Pillars */}
              <div className="pt-4 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-[#0B1021] border border-indigo-500/20">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-white">Commercial Acumen (B.Com)</div>
                    <div className="text-[11px] text-slate-300">Understanding market economics and consumer mindset.</div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-[#0B1021] border border-indigo-500/20">
                  <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-white">Hands-on Campaign Experience</div>
                    <div className="text-[11px] text-slate-300">4 months intensive practical training completed.</div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-[#0B1021] border border-indigo-500/20">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-white">Visual Design Execution</div>
                    <div className="text-[11px] text-slate-300">Canva pro design for carousels, stories & posts.</div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-[#0B1021] border border-indigo-500/20">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-white">Collaborative & Dedicated</div>
                    <div className="text-[11px] text-slate-300">Transparent reporting and timely communication.</div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  id="about-contact-btn"
                  onClick={onContactClick}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-xs tracking-wide shadow-md shadow-indigo-600/40 transition-all flex items-center gap-2 border border-indigo-400/30"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Get In Touch with Priyanka</span>
                </button>
                <a
                  id="about-download-summary"
                  href="#experience"
                  className="px-5 py-2.5 rounded-xl bg-[#131C38] hover:bg-[#1A264D] text-slate-200 hover:text-white font-semibold text-xs tracking-wide border border-indigo-500/30 transition-all flex items-center gap-2"
                >
                  <FileText className="w-3.5 h-3.5 text-indigo-400" />
                  <span>View Qualifications & Training</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Key Qualification Cards & Highlights */}
          <div className="lg:col-span-5 space-y-4">
            {/* Card 1: Practical Training */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-[#101730] to-[#0A0E1F] border border-indigo-500/30 hover:border-indigo-400/60 transition-all shadow-xl">
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl bg-indigo-600/20 text-indigo-300 border border-indigo-500/30">
                  <Award className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider bg-emerald-950/70 text-emerald-300 border border-emerald-500/40 rounded-full">
                  Completed
                </span>
              </div>
              <h4 className="mt-4 text-base font-bold text-white">4 Months Practical Training</h4>
              <p className="text-xs text-indigo-300 font-medium">Digital Marketing & Social Media Execution</p>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                Applied theoretical marketing principles into real project exercises: creating post calendars, designing Canva carousels, optimizing Instagram profiles, and understanding consumer interaction.
              </p>
            </div>

            {/* Card 2: Specialized Institute */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-[#12132E] to-[#0A0D1F] border border-purple-500/30 hover:border-purple-400/60 transition-all shadow-xl">
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl bg-purple-600/20 text-purple-300 border border-purple-500/30">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider bg-purple-950/70 text-purple-200 border border-purple-500/40 rounded-full">
                  Gwalior Institute
                </span>
              </div>
              <h4 className="mt-4 text-base font-bold text-white">Digital Marketing Course</h4>
              <p className="text-xs text-purple-300 font-medium">Comprehensive Digital Marketing Curriculum</p>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                Deep dive into social media management, organic marketing channels, search engine fundamentals, and multi-channel campaign architectures.
              </p>
            </div>

            {/* Card 3: Academic Foundation */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-[#0F1833] to-[#090E1E] border border-blue-500/30 hover:border-blue-400/60 transition-all shadow-xl">
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl bg-blue-600/20 text-blue-300 border border-blue-500/30">
                  <Target className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider bg-blue-950/70 text-blue-200 border border-blue-500/40 rounded-full">
                  Graduate
                </span>
              </div>
              <h4 className="mt-4 text-base font-bold text-white">Bachelor of Commerce (B.Com)</h4>
              <p className="text-xs text-blue-300 font-medium">Commerce, Marketing & Business Dynamics</p>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                Provides a strategic framework for understanding business costs, client needs, market positioning, and commercial communication.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
