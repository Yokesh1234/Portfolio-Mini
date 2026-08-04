import React from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { 
  ArrowRight, 
  Sparkles, 
  FolderGit2, 
  Mail, 
  CheckCircle2, 
  Layers, 
  Code2, 
  Cpu, 
  Download 
} from 'lucide-react';

interface HeroProps {
  darkMode: boolean;
  onOpenResumeModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ darkMode, onOpenResumeModal }) => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden"
    >
      {/* Animated gradient mesh & floating blur effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            x: [0, 30, 0],
            y: [0, -30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className={`absolute -top-20 -left-20 w-96 h-96 rounded-full blur-3xl opacity-20 ${
            darkMode ? 'bg-indigo-600' : 'bg-indigo-400'
          }`}
        />
        <motion.div
          animate={{
            x: [0, -40, 0],
            y: [0, 40, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className={`absolute top-1/3 -right-20 w-96 h-96 rounded-full blur-3xl opacity-15 ${
            darkMode ? 'bg-purple-600' : 'bg-indigo-300'
          }`}
        />
        {/* Subtle grid pattern background */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(${darkMode ? '#ffffff' : '#000000'} 1px, transparent 1px)`,
            backgroundSize: '24px 24px',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline & Intro */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Availability Pill */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-xs font-medium border"
              style={{
                backgroundColor: darkMode ? 'rgba(39, 39, 42, 0.6)' : 'rgba(238, 242, 255, 0.8)',
                borderColor: darkMode ? 'rgba(63, 63, 70, 0.8)' : 'rgba(199, 210, 254, 0.8)',
                color: darkMode ? '#A5B4FC' : '#4338CA',
              }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>{PERSONAL_INFO.availability}</span>
            </motion.div>

            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-2"
            >
              <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] ${
                darkMode ? 'text-white' : 'text-zinc-900'
              }`}>
                {PERSONAL_INFO.headline}
              </h1>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className={`text-lg sm:text-xl font-normal max-w-2xl leading-relaxed ${
                darkMode ? 'text-zinc-400' : 'text-zinc-600'
              }`}
            >
              {PERSONAL_INFO.subtitle}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <button
                id="hero-view-projects-btn"
                onClick={() => scrollTo('projects')}
                className="inline-flex items-center justify-center space-x-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold bg-indigo-600 text-white shadow-lg shadow-indigo-600/25 hover:bg-indigo-500 transition-all duration-200 transform hover:-translate-y-0.5"
              >
                <FolderGit2 className="w-4 h-4" />
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 ml-0.5" />
              </button>

              <button
                id="hero-contact-me-btn"
                onClick={() => scrollTo('contact')}
                className={`inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl text-sm font-semibold border transition-all duration-200 ${
                  darkMode
                    ? 'bg-zinc-900/80 border-zinc-800 text-zinc-200 hover:bg-zinc-800 hover:border-zinc-700'
                    : 'bg-white border-zinc-200 text-zinc-800 hover:bg-zinc-50 shadow-xs'
                }`}
              >
                <Mail className="w-4 h-4 text-indigo-500" />
                <span>Contact Me</span>
              </button>

              <button
                id="hero-resume-btn"
                onClick={onOpenResumeModal}
                className={`inline-flex items-center justify-center space-x-1.5 px-4 py-3.5 rounded-xl text-sm font-medium transition-colors ${
                  darkMode ? 'text-zinc-400 hover:text-white' : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                <Download className="w-4 h-4" />
                <span>Resume</span>
              </button>
            </motion.div>

            {/* Tech Badges Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="pt-6 border-t border-zinc-200/40 dark:border-zinc-800/60 flex items-center space-x-6 text-xs text-zinc-500 dark:text-zinc-400"
            >
              <span className="font-medium text-zinc-400 dark:text-zinc-500 uppercase tracking-wider text-[10px]">
                Tech Stack
              </span>
              <div className="flex items-center space-x-4">
                <span className="hover:text-indigo-500 transition-colors">React 19</span>
                <span>•</span>
                <span className="hover:text-indigo-500 transition-colors">Next.js 14</span>
                <span>•</span>
                <span className="hover:text-indigo-500 transition-colors">TypeScript</span>
                <span>•</span>
                <span className="hover:text-indigo-500 transition-colors">Tailwind CSS</span>
                <span className="hidden sm:inline">•</span>
                <span className="hidden sm:inline hover:text-indigo-500 transition-colors">Gemini AI</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Profile Portrait & Floating Badges */}
          <div className="lg:col-span-5 flex justify-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative w-full max-w-sm sm:max-w-md aspect-square rounded-3xl p-3 border transition-all"
              style={{
                backgroundColor: darkMode ? 'rgba(24, 24, 27, 0.4)' : 'rgba(255, 255, 255, 0.6)',
                borderColor: darkMode ? 'rgba(39, 39, 42, 0.8)' : 'rgba(229, 231, 235, 0.8)',
              }}
            >
              {/* Profile Image Frame */}
              <div className="w-full h-full rounded-2xl overflow-hidden relative shadow-2xl group">
                <img
                  src={PERSONAL_INFO.avatarUrl}
                  alt={PERSONAL_INFO.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                
                <div className="absolute bottom-4 left-4 right-4 text-white p-3 rounded-xl backdrop-blur-md bg-black/40 border border-white/10">
                  <p className="text-sm font-semibold">{PERSONAL_INFO.name}</p>
                  <p className="text-xs text-zinc-300">{PERSONAL_INFO.title}</p>
                </div>
              </div>

              {/* Floating Glassmorphism Badge 1: Experience */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className={`absolute -top-4 -left-4 px-4 py-2.5 rounded-2xl border shadow-xl backdrop-blur-md flex items-center space-x-3 ${
                  darkMode
                    ? 'bg-zinc-900/90 border-zinc-800 text-white'
                    : 'bg-white/95 border-zinc-200 text-zinc-900'
                }`}
              >
                <div className="w-8 h-8 rounded-lg bg-indigo-600/10 text-indigo-500 flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold">5+ Years</p>
                  <p className="text-[10px] text-zinc-500 dark:text-zinc-400">Full Stack Arch</p>
                </div>
              </motion.div>

              {/* Floating Glassmorphism Badge 2: Projects */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className={`absolute -bottom-4 -right-4 px-4 py-2.5 rounded-2xl border shadow-xl backdrop-blur-md flex items-center space-x-3 ${
                  darkMode
                    ? 'bg-zinc-900/90 border-zinc-800 text-white'
                    : 'bg-white/95 border-zinc-200 text-zinc-900'
                }`}
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold">50+ Shipped</p>
                  <p className="text-[10px] text-zinc-500 dark:text-zinc-400">High Impact Apps</p>
                </div>
              </motion.div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
