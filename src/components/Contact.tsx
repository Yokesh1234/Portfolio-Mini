import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ContactFormData } from '../types';
import { 
  Mail, 
  Send, 
  Check, 
  Copy, 
  Github, 
  Linkedin, 
  Twitter, 
  Dribbble, 
  MapPin, 
  Clock, 
  Instagram,
  MessageSquare,
  Sparkles
} from 'lucide-react';

interface ContactProps {
  darkMode: boolean;
}

export const Contact: React.FC<ContactProps> = ({ darkMode }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('sending');
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    }, 1200);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-500">
            Let's Collaborate
          </p>
          <h2 className={`text-3xl sm:text-4xl font-bold tracking-tight ${
            darkMode ? 'text-white' : 'text-zinc-900'
          }`}>
            Get In Touch
          </h2>
          <p className={`text-base ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
            Have an exciting project, consulting inquiry, or architectural challenge? Send a message or reach out directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Info & Social Links */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Quick Email Copy Card */}
            <div className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${
              darkMode
                ? 'bg-zinc-900/60 border-zinc-800'
                : 'bg-white border-zinc-200 shadow-xs'
            }`}>
              <div className="space-y-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-indigo-500">
                  Direct Email
                </span>
                <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-zinc-900'}`}>
                  {PERSONAL_INFO.email}
                </h3>
                <p className={`text-xs ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
                  I typically respond within 24 hours.
                </p>
              </div>

              <button
                id="copy-email-btn"
                onClick={handleCopyEmail}
                className={`w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-xl text-xs font-semibold border transition-all ${
                  copiedEmail
                    ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30'
                    : darkMode
                    ? 'bg-zinc-800 hover:bg-zinc-700 text-white border-zinc-700'
                    : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-900 border-zinc-200'
                }`}
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-500" />
                    <span>Copied to Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-indigo-500" />
                    <span>Copy Email Address</span>
                  </>
                )}
              </button>

              <div className="space-y-3 pt-4 border-t border-zinc-200/40 dark:border-zinc-800">
                <div className="flex items-center space-x-3 text-xs text-zinc-500 dark:text-zinc-400">
                  <MapPin className="w-4 h-4 text-indigo-500 flex-shrink-0" />
                  <span>Based in {PERSONAL_INFO.location}</span>
                </div>
                <div className="flex items-center space-x-3 text-xs text-zinc-500 dark:text-zinc-400">
                  <Clock className="w-4 h-4 text-indigo-500 flex-shrink-0" />
                  <span>Timezone: IST (UTC+5:30) • Remote Friendly</span>
                </div>
              </div>
            </div>

            {/* Social Icons Row */}
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-500">
                Connect on Socials
              </p>
              <div className="flex items-center space-x-3">
                <a
                  href={PERSONAL_INFO.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-2xl border transition-all hover:-translate-y-1 ${
                    darkMode
                      ? 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:text-white hover:border-indigo-500'
                      : 'bg-white border-zinc-200 text-zinc-700 hover:text-zinc-900 hover:border-indigo-400 shadow-xs'
                  }`}
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={PERSONAL_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-2xl border transition-all hover:-translate-y-1 ${
                    darkMode
                      ? 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:text-white hover:border-indigo-500'
                      : 'bg-white border-zinc-200 text-zinc-700 hover:text-zinc-900 hover:border-indigo-400 shadow-xs'
                  }`}
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href={PERSONAL_INFO.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-2xl border transition-all hover:-translate-y-1 ${
                    darkMode
                      ? 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:text-white hover:border-indigo-500'
                      : 'bg-white border-zinc-200 text-zinc-700 hover:text-zinc-900 hover:border-indigo-400 shadow-xs'
                  }`}
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href={PERSONAL_INFO.socials.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-2xl border transition-all hover:-translate-y-1 ${
                    darkMode
                      ? 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:text-white hover:border-indigo-500'
                      : 'bg-white border-zinc-200 text-zinc-700 hover:text-zinc-900 hover:border-indigo-400 shadow-xs'
                  }`}
                >
                  <Twitter className="w-5 h-5" />
                </a>
                <a
                  href={PERSONAL_INFO.socials.dribbble}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-2xl border transition-all hover:-translate-y-1 ${
                    darkMode
                      ? 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:text-white hover:border-indigo-500'
                      : 'bg-white border-zinc-200 text-zinc-700 hover:text-zinc-900 hover:border-indigo-400 shadow-xs'
                  }`}
                >
                  <Dribbble className="w-5 h-5" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <form
              id="contact-form"
              onSubmit={handleSubmit}
              className={`p-8 sm:p-10 rounded-3xl border space-y-6 ${
                darkMode
                  ? 'bg-zinc-900/60 border-zinc-800'
                  : 'bg-white border-zinc-200 shadow-xs'
              }`}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="contact-name" className={`block text-xs font-semibold ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Jane Doe"
                    className={`w-full px-4 py-3 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors ${
                      darkMode
                        ? 'bg-zinc-900 border-zinc-800 text-white placeholder-zinc-500'
                        : 'bg-zinc-50 border-zinc-200 text-zinc-900 placeholder-zinc-400'
                    }`}
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="contact-email" className={`block text-xs font-semibold ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                    Your Email *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="jane@company.com"
                    className={`w-full px-4 py-3 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors ${
                      darkMode
                        ? 'bg-zinc-900 border-zinc-800 text-white placeholder-zinc-500'
                        : 'bg-zinc-50 border-zinc-200 text-zinc-900 placeholder-zinc-400'
                    }`}
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-2">
                <label htmlFor="contact-subject" className={`block text-xs font-semibold ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="New Project Inquiry / Consulting"
                  className={`w-full px-4 py-3 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors ${
                    darkMode
                      ? 'bg-zinc-900 border-zinc-800 text-white placeholder-zinc-500'
                      : 'bg-zinc-50 border-zinc-200 text-zinc-900 placeholder-zinc-400'
                  }`}
                />
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label htmlFor="contact-message" className={`block text-xs font-semibold ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell me about your project, timeline, and goals..."
                  className={`w-full px-4 py-3 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors resize-none ${
                    darkMode
                      ? 'bg-zinc-900 border-zinc-800 text-white placeholder-zinc-500'
                      : 'bg-zinc-50 border-zinc-200 text-zinc-900 placeholder-zinc-400'
                  }`}
                />
              </div>

              {/* Submit Button */}
              <button
                id="submit-contact-form-btn"
                type="submit"
                disabled={status !== 'idle'}
                className="w-full flex items-center justify-center space-x-2 py-4 px-6 rounded-xl text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-500 shadow-md transition-all duration-200 disabled:opacity-75"
              >
                {status === 'sending' ? (
                  <span className="flex items-center space-x-2">
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Sending Message...</span>
                  </span>
                ) : status === 'success' ? (
                  <span className="flex items-center space-x-2 text-emerald-300">
                    <Check className="w-4 h-4" />
                    <span>Message Sent Successfully!</span>
                  </span>
                ) : (
                  <span className="flex items-center space-x-2">
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </span>
                )}
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
