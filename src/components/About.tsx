import React from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO, STATS } from '../data/portfolioData';
import { Download, Award, Clock, Users, ShieldCheck, Terminal, HeartHandshake } from 'lucide-react';

interface AboutProps {
  darkMode: boolean;
  onOpenResumeModal: () => void;
}

export const About: React.FC<AboutProps> = ({ darkMode, onOpenResumeModal }) => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-semibold uppercase tracking-widest text-indigo-500"
          >
            About Me
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className={`text-3xl sm:text-4xl font-bold tracking-tight ${
              darkMode ? 'text-white' : 'text-zinc-900'
            }`}
          >
            Architecting modern applications with craftsmanship & speed.
          </motion.h2>
        </div>

        {/* Two-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Image with Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-3xl overflow-hidden border shadow-2xl p-2 bg-gradient-to-b from-indigo-500/10 to-transparent"
              style={{
                borderColor: darkMode ? 'rgba(39, 39, 42, 0.8)' : 'rgba(229, 231, 235, 0.8)',
              }}
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden relative">
                <img
                  src={PERSONAL_INFO.aboutImageUrl}
                  alt="About Alex Rivera"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                {/* Quote overlay */}
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                  <p className="text-xs uppercase tracking-wider text-indigo-300 font-semibold">Engineering Philosophy</p>
                  <p className="text-sm font-medium italic opacity-90">
                    "Simplicity is prerequisite for reliability. Great UI feels like magic, but is built on solid architectural foundations."
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Bio & Experience Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="space-y-4">
              <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-zinc-900'}`}>
                Hi, I'm Alex Rivera 👋
              </h3>
              <p className={`text-base leading-relaxed ${darkMode ? 'text-zinc-300' : 'text-zinc-600'}`}>
                I am a Lead Full Stack Engineer and UI Architect with over half a decade of hands-on experience crafting high-performance web products. From initial Figma designs to scalable serverless microservices and Gemini AI integrations, I bridge the gap between aesthetic design and engineering rigor.
              </p>
              <p className={`text-base leading-relaxed ${darkMode ? 'text-zinc-300' : 'text-zinc-600'}`}>
                My focus centers on developer experience, 60fps micro-interactions, clean API contracts, and robust frontend design systems that empower teams to ship features twice as fast.
              </p>
            </div>

            {/* Key Stats Counter Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
              {STATS.map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`p-4 rounded-2xl border text-left transition-all hover:border-indigo-500/50 ${
                    darkMode
                      ? 'bg-zinc-900/60 border-zinc-800'
                      : 'bg-white border-zinc-200 shadow-xs'
                  }`}
                >
                  <p className="text-2xl sm:text-3xl font-extrabold text-indigo-500 tracking-tight">
                    {stat.value}
                  </p>
                  <p className={`text-xs font-semibold mt-1 ${darkMode ? 'text-zinc-200' : 'text-zinc-800'}`}>
                    {stat.label}
                  </p>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                    {stat.subtext}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Resume Button CTA */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                id="about-download-resume-btn"
                onClick={onOpenResumeModal}
                className="inline-flex items-center space-x-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold bg-indigo-600 text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-500 transition-all duration-200"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </button>

              <div className="flex items-center space-x-3 text-xs text-zinc-500 dark:text-zinc-400">
                <span className="flex items-center space-x-1">
                  <Terminal className="w-4 h-4 text-indigo-500" />
                  <span>San Francisco, CA</span>
                </span>
                <span>•</span>
                <span className="flex items-center space-x-1">
                  <HeartHandshake className="w-4 h-4 text-emerald-500" />
                  <span>Open to consulting</span>
                </span>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};
