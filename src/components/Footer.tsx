import React from 'react';
import { ArrowUp, Heart, Sparkles } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer id="main-footer" className="bg-[#050711] border-t border-indigo-500/20 py-14 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-10 border-b border-indigo-500/15">
          {/* Brand Col */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-md shadow-indigo-600/30">
                PJ
              </div>
              <span className="font-heading font-bold text-lg text-white">
                {PROFILE_INFO.name}
              </span>
            </div>
            <p className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-300 to-blue-300 font-medium text-xs">
              {PROFILE_INFO.role}
            </p>
            <p className="text-slate-300 text-xs max-w-sm italic">
              &ldquo;Building brands through creative ideas and digital strategies.&rdquo;
            </p>
          </div>

          {/* Footer Quick Navigation Links */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                id={`footer-link-${link.name.toLowerCase()}`}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  const target = document.querySelector(link.href);
                  if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className="text-slate-300 hover:text-white font-medium transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Back to top button */}
          <div>
            <button
              id="footer-back-to-top-btn"
              onClick={scrollToTop}
              className="p-3 rounded-full bg-[#0D1429] border border-indigo-500/30 hover:border-purple-400 hover:bg-gradient-to-r hover:from-indigo-600 hover:to-purple-600 text-slate-300 hover:text-white transition-all shadow-md flex items-center gap-1.5"
              aria-label="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
              <span className="text-[11px] font-semibold pr-1">Top</span>
            </button>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-[11px] text-slate-400">
          <div>
            &copy; {new Date().getFullYear()} {PROFILE_INFO.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-1 text-slate-300">
            <span>Portfolio crafted for Digital Marketing & Social Media Brand Presence</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
