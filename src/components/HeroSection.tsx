import React from 'react';
import {
  ArrowRight,
  Sparkles,
  Award,
  CheckCircle2,
  Share2,
  TrendingUp,
  Instagram,
  Palette,
  Eye,
  BarChart3,
  Layers,
  Send,
  Zap,
} from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';

interface HeroSectionProps {
  onExplorePortfolio: () => void;
  onWorkWithMe: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExplorePortfolio,
  onWorkWithMe,
}) => {
  return (
    <section
      id="hero"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden min-h-[92vh] flex items-center"
    >
      {/* Background ambient lighting effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[800px] h-[500px] bg-gradient-to-tr from-indigo-600/15 via-purple-600/15 to-cyan-500/10 blur-[130px] -z-10 pointer-events-none rounded-full" />
      <div className="absolute top-20 right-10 w-96 h-96 bg-indigo-500/10 blur-[100px] -z-10 pointer-events-none rounded-full" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-purple-500/10 blur-[100px] -z-10 pointer-events-none rounded-full" />

      {/* Grid pattern overlay subtle */}
      <div
        className="absolute inset-0 -z-20 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.4) 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headline, Bio & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            {/* Status Pill */}
            <div
              id="hero-status-badge"
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-indigo-950/60 border border-indigo-500/30 text-indigo-300 text-xs font-semibold tracking-wide shadow-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
              </span>
              <span>Available for Freelance & Social Media Projects</span>
            </div>

            {/* Main Headline */}
            <h1
              id="hero-main-headline"
              className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.12]"
            >
              Grow Your Brand.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-300 to-cyan-300">
                Build Your Presence.
              </span>{' '}
              Get Results.
            </h1>

            {/* Exact Subheadline */}
            <p
              id="hero-subheadline"
              className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-normal"
            >
              {PROFILE_INFO.subheadline}
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <button
                id="hero-work-with-me-btn"
                onClick={onWorkWithMe}
                className="group w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-sm tracking-wide shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2.5"
              >
                <Send className="w-4 h-4 text-white" />
                <span>Work With Me</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                id="hero-view-portfolio-btn"
                onClick={onExplorePortfolio}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 hover:text-white font-semibold text-sm tracking-wide border border-slate-700/80 hover:border-indigo-500/50 transition-all duration-200 flex items-center justify-center gap-2.5 shadow-sm"
              >
                <Layers className="w-4 h-4 text-indigo-400" />
                <span>View My Portfolio</span>
              </button>
            </div>

            {/* Small Trust Indicators */}
            <div className="pt-4 border-t border-slate-800/80 w-full">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                Verified Foundations & Capabilities
              </div>
              <div
                id="hero-trust-indicators-grid"
                className="grid grid-cols-2 sm:grid-cols-4 gap-2.5"
              >
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-900/60 border border-slate-800/80">
                  <div className="p-1 rounded bg-indigo-500/20 text-indigo-400">
                    <Award className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-medium text-slate-200 leading-tight">
                    4+ Months Practical Training
                  </span>
                </div>

                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-900/60 border border-slate-800/80">
                  <div className="p-1 rounded bg-blue-500/20 text-blue-400">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-medium text-slate-200 leading-tight">
                    Digital Marketing Certified/Trained
                  </span>
                </div>

                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-900/60 border border-slate-800/80">
                  <div className="p-1 rounded bg-purple-500/20 text-purple-400">
                    <Share2 className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-medium text-slate-200 leading-tight">
                    Social Media Marketing
                  </span>
                </div>

                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-900/60 border border-slate-800/80">
                  <div className="p-1 rounded bg-cyan-500/20 text-cyan-400">
                    <Zap className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-medium text-slate-200 leading-tight">
                    Creative & Result-Focused
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: High-End Digital Marketing Visual Studio Card */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            {/* Visual Container */}
            <div
              id="hero-profile-visual-card"
              className="relative w-full max-w-md bg-gradient-to-b from-slate-900/90 via-slate-900/70 to-[#0A0F1D] p-6 sm:p-7 rounded-3xl border border-slate-800 shadow-2xl shadow-indigo-950/40 backdrop-blur-xl"
            >
              {/* Top Bar of the Card */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800/80">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                </div>
                <div className="text-[11px] font-mono tracking-wider text-slate-400 bg-slate-800/60 px-2.5 py-0.5 rounded-full border border-slate-700/50">
                  SMM Studio &bull; Pro
                </div>
              </div>

              {/* Central Profile Representation */}
              <div className="mt-6 flex flex-col items-center text-center">
                {/* Modern Avatar / Brand Icon with Glow */}
                <div className="relative group">
                  <div className="absolute -inset-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 rounded-2xl blur-sm opacity-70 group-hover:opacity-100 transition duration-300"></div>
                  <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-gradient-to-br from-[#131B2E] to-[#0A0F1D] border-2 border-indigo-400/40 flex flex-col items-center justify-center p-3 shadow-inner">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white text-2xl font-bold font-heading shadow-md">
                      PJ
                    </div>
                    <span className="mt-2 text-[10px] font-bold tracking-wider text-indigo-300 uppercase">
                      Priyanka J.
                    </span>
                  </div>

                  {/* Verified Badge */}
                  <div className="absolute -bottom-2 -right-2 bg-indigo-600 text-white p-1.5 rounded-full shadow-lg border-2 border-slate-900">
                    <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                  </div>
                </div>

                {/* Name & Credentials */}
                <h3 className="mt-4 font-heading font-bold text-xl text-white">
                  {PROFILE_INFO.name}
                </h3>
                <p className="text-xs text-indigo-300 font-medium mt-0.5">
                  Digital Marketing & Social Media Professional
                </p>
                <div className="mt-2.5 flex items-center gap-1.5 text-[11px] text-slate-400 bg-slate-800/50 px-3 py-1 rounded-full border border-slate-700/40">
                  <span>Gwalior Institute Trained</span>
                  <span>&bull;</span>
                  <span>B.Com Graduate</span>
                </div>
              </div>

              {/* Interactive Marketing Dashboard Widget Simulation */}
              <div className="mt-6 space-y-3">
                {/* Strategy Stat Bar 1 */}
                <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/50 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-pink-500/20 text-pink-400">
                      <Instagram className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white">Instagram Strategy</div>
                      <div className="text-[10px] text-slate-400">Grid, Reels & Story Curation</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" /> Active
                    </span>
                  </div>
                </div>

                {/* Strategy Stat Bar 2 */}
                <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/50 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-indigo-500/20 text-indigo-400">
                      <Palette className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white">Canva Social Design</div>
                      <div className="text-[10px] text-slate-400">Carousels, Posts & Flyers</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-indigo-300 bg-indigo-950/60 px-2 py-0.5 rounded border border-indigo-500/30">
                      High-Impact
                    </span>
                  </div>
                </div>

                {/* Live Campaign Focus Bar */}
                <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/50 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-cyan-500/20 text-cyan-400">
                      <BarChart3 className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white">Brand Promotion & SEO</div>
                      <div className="text-[10px] text-slate-400">Organic Reach & Search Basics</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-cyan-400">Targeted</span>
                  </div>
                </div>
              </div>

              {/* Bottom Card Footer */}
              <div className="mt-5 pt-3 border-t border-slate-800/70 flex items-center justify-between text-[11px] text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5 text-indigo-400" />
                  Ready to elevate your feed
                </span>
                <span className="text-indigo-400 font-semibold cursor-pointer hover:underline" onClick={onWorkWithMe}>
                  Get in touch &rarr;
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
