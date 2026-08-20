import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Sparkles,
  CheckCircle2,
  Instagram,
  Linkedin,
  Facebook,
  Copy,
  Check,
  Clock,
  MessageSquare,
} from 'lucide-react';
import { PROFILE_INFO, SERVICES_DATA } from '../data/portfolioData';
import { ContactFormData } from '../types';

interface ContactSectionProps {
  initialService?: string;
  initialMessage?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  initialService = '',
  initialMessage = '',
}) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    serviceRequired: initialService || 'Social Media Marketing',
    message: initialMessage || '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Update when initialService or message changes from external triggers (e.g. Scope Builder or Service card click)
  React.useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, serviceRequired: initialService }));
    }
    if (initialMessage) {
      setFormData((prev) => ({ ...prev, message: initialMessage }));
    }
  }, [initialService, initialMessage]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate sending & trigger mailto
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      const subject = encodeURIComponent(`Project Inquiry: ${formData.serviceRequired} - ${formData.name}`);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nService Required: ${formData.serviceRequired}\n\nMessage:\n${formData.message}`
      );
      // Construct mailto link
      window.location.href = `mailto:${PROFILE_INFO.email}?subject=${subject}&body=${body}`;
    }, 600);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section id="contact" className="py-20 md:py-28 relative bg-[#060A17] border-t border-indigo-500/20">
      {/* Glow */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-purple-600/15 blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-0 w-96 h-96 bg-blue-600/15 blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0D1429] border border-indigo-500/30 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-3 shadow-md shadow-indigo-950/40">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>Direct Inquiries</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Start a Conversation with{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-300 to-blue-300">
              Priyanka
            </span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base">
            Have a project, campaign, or freelance requirement? Fill out the form or reach out directly via email.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Direct Contact Info & Socials */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-7 sm:p-8 rounded-3xl bg-[#0D1429] border border-indigo-500/20 shadow-xl shadow-black/20 space-y-6">
              <h3 className="text-xl font-bold text-white">
                Contact Information
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Whether you need complete social media handling, Canva marketing templates, or an audit of your current profiles, I am excited to help your brand grow.
              </p>

              {/* Direct email card */}
              <div className="p-4 rounded-2xl bg-[#111A36] border border-indigo-500/30 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-indigo-600/20 text-indigo-300 border border-indigo-500/30">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Email Address
                    </div>
                    <a
                      href={`mailto:${PROFILE_INFO.email}`}
                      className="text-xs sm:text-sm font-semibold text-white hover:text-indigo-300 transition-colors"
                    >
                      {PROFILE_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  id="copy-email-btn"
                  onClick={handleCopyEmail}
                  className="p-2 text-slate-400 hover:text-white bg-[#1A264D] hover:bg-indigo-600 rounded-lg transition-colors border border-indigo-500/30"
                  title="Copy email address"
                  aria-label="Copy email"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Location Card */}
              <div className="p-4 rounded-2xl bg-[#111A36] border border-indigo-500/30 flex items-center gap-3 shadow-sm">
                <div className="p-2.5 rounded-xl bg-purple-600/20 text-purple-300 border border-purple-500/30">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Location & Availability
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-white">
                    {PROFILE_INFO.location}
                  </div>
                </div>
              </div>

              {/* Working Hours / Response */}
              <div className="p-4 rounded-2xl bg-[#111A36] border border-indigo-500/30 flex items-center gap-3 shadow-sm">
                <div className="p-2.5 rounded-xl bg-emerald-600/20 text-emerald-300 border border-emerald-500/30">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Response Commitment
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-white">
                    Replies within 24 business hours
                  </div>
                </div>
              </div>

              {/* Social Media Links Icons */}
              <div className="pt-4 border-t border-slate-800/80">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Connect on Social Media
                </div>
                <div id="social-links-container" className="flex items-center gap-3">
                  <a
                    id="social-instagram-link"
                    href={PROFILE_INFO.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-[#111A36] hover:bg-pink-600 text-slate-300 hover:text-white border border-indigo-500/30 transition-all duration-200 shadow-sm"
                    aria-label="Instagram Profile"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>

                  <a
                    id="social-linkedin-link"
                    href={PROFILE_INFO.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-[#111A36] hover:bg-blue-600 text-slate-300 hover:text-white border border-indigo-500/30 transition-all duration-200 shadow-sm"
                    aria-label="LinkedIn Profile"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>

                  <a
                    id="social-facebook-link"
                    href={PROFILE_INFO.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-[#111A36] hover:bg-indigo-600 text-slate-300 hover:text-white border border-indigo-500/30 transition-all duration-200 shadow-sm"
                    aria-label="Facebook Profile"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                </div>
                <span className="text-[10px] text-slate-400 mt-2 block">
                  *Official social profiles (placeholder links configured)
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-7 sm:p-8 rounded-3xl bg-[#0D1429] border border-indigo-500/20 shadow-xl shadow-black/20">
              <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-indigo-400" />
                Send a Message
              </h3>
              <p className="text-xs text-slate-300 mb-6">
                Fill out the required information below to initiate your project inquiry.
              </p>

              {isSubmitted ? (
                <div className="p-8 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 text-center space-y-3 animate-in fade-in">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h4 className="font-heading text-lg font-bold text-white">
                    Thank You, {formData.name}!
                  </h4>
                  <p className="text-xs text-slate-300 max-w-md mx-auto">
                    Your inquiry details have been composed. If your email client didn’t launch automatically, you can email directly at{' '}
                    <strong className="text-emerald-300">{PROFILE_INFO.email}</strong>.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-3 px-4 py-2 text-xs font-semibold text-slate-200 bg-[#131C38] hover:bg-[#1C2952] border border-indigo-500/30 rounded-lg transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form id="contact-form" onSubmit={handleSubmit} className="space-y-4">
                  {/* Name */}
                  <div>
                    <label htmlFor="name-input" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                      Your Name <span className="text-indigo-400">*</span>
                    </label>
                    <input
                      id="name-input"
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full px-4 py-3 rounded-xl bg-[#111A36] border border-indigo-500/30 text-white placeholder:text-slate-500 text-sm focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 transition-all shadow-inner"
                    />
                  </div>

                  {/* Email & Phone Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Email */}
                    <div>
                      <label htmlFor="email-input" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                        Email Address <span className="text-indigo-400">*</span>
                      </label>
                      <input
                        id="email-input"
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#111A36] border border-indigo-500/30 text-white placeholder:text-slate-500 text-sm focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 transition-all shadow-inner"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label htmlFor="phone-input" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                        Phone / WhatsApp
                      </label>
                      <input
                        id="phone-input"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 00000"
                        className="w-full px-4 py-3 rounded-xl bg-[#111A36] border border-indigo-500/30 text-white placeholder:text-slate-500 text-sm focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 transition-all shadow-inner"
                      />
                    </div>
                  </div>

                  {/* Service Required */}
                  <div>
                    <label htmlFor="service-select" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                      Service Required <span className="text-indigo-400">*</span>
                    </label>
                    <select
                      id="service-select"
                      name="serviceRequired"
                      value={formData.serviceRequired}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-[#111A36] border border-indigo-500/30 text-white text-sm focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 transition-all shadow-inner"
                    >
                      {SERVICES_DATA.map((srv) => (
                        <option key={srv.id} value={srv.title} className="bg-[#0D1429] text-white">
                          {srv.title}
                        </option>
                      ))}
                      <option value="Custom Social Media Package" className="bg-[#0D1429] text-white">Custom Social Media Package</option>
                      <option value="Freelance / Contract Opportunity" className="bg-[#0D1429] text-white">Freelance / Contract Opportunity</option>
                      <option value="Internship / Full-Time Role" className="bg-[#0D1429] text-white">Internship / Full-Time Role</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message-textarea" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                      Project Details & Message <span className="text-indigo-400">*</span>
                    </label>
                    <textarea
                      id="message-textarea"
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Describe your business, social media channels, or specific requirements..."
                      className="w-full px-4 py-3 rounded-xl bg-[#111A36] border border-indigo-500/30 text-white placeholder:text-slate-500 text-sm focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 transition-all resize-none shadow-inner"
                    />
                  </div>

                  {/* Submit CTA */}
                  <button
                    id="contact-send-message-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-sm tracking-wide shadow-lg shadow-indigo-600/40 hover:shadow-purple-600/50 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 border border-indigo-400/40"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                        Sending...
                      </span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
