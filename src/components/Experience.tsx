import React from 'react';
import { motion } from 'motion/react';
import { EXPERIENCES } from '../data/portfolioData';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

interface ExperienceProps {
  darkMode: boolean;
}

export const Experience: React.FC<ExperienceProps> = ({ darkMode }) => {
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-500">
            Career Journey
          </p>
          <h2 className={`text-3xl sm:text-4xl font-bold tracking-tight ${
            darkMode ? 'text-white' : 'text-zinc-900'
          }`}>
            Work Experience
          </h2>
          <p className={`text-base ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
            Proven track record leading engineering teams, shipping core platform infrastructure, and scaling design systems.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Connecting Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 bg-zinc-200 dark:bg-zinc-800" />

          <div className="space-y-12">
            {EXPERIENCES.map((exp, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className="relative flex flex-col sm:flex-row items-start"
                >
                  {/* Timeline Badge Node */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 top-0 z-10 w-9 h-9 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-lg ring-4 ring-white dark:ring-[#0F0F10]">
                    <Briefcase className="w-4 h-4" />
                  </div>

                  {/* Card Container Layout */}
                  <div className={`w-full sm:w-[calc(50%-2rem)] pl-12 sm:pl-0 ${
                    isEven ? 'sm:mr-auto sm:text-right' : 'sm:ml-auto sm:text-left'
                  }`}>
                    <div className={`p-6 sm:p-8 rounded-3xl border transition-all duration-300 ${
                      darkMode
                        ? 'bg-zinc-900/60 border-zinc-800 hover:border-indigo-500/40'
                        : 'bg-white border-zinc-200 shadow-xs hover:shadow-md'
                    }`}>
                      {/* Header Info */}
                      <div className="space-y-1 mb-4">
                        <div className={`flex items-center space-x-2 ${
                          isEven ? 'sm:justify-end' : 'sm:justify-start'
                        }`}>
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            exp.isCurrent
                              ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                              : darkMode
                              ? 'bg-zinc-800 text-zinc-300'
                              : 'bg-zinc-100 text-zinc-700'
                          }`}>
                            {exp.duration}
                          </span>
                        </div>

                        <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-zinc-900'}`}>
                          {exp.role}
                        </h3>

                        <div className={`flex flex-wrap items-center gap-2 text-xs text-indigo-500 font-semibold ${
                          isEven ? 'sm:justify-end' : 'sm:justify-start'
                        }`}>
                          <span>{exp.company}</span>
                          <span>•</span>
                          <span className="text-zinc-400 font-normal flex items-center space-x-1">
                            <MapPin className="w-3 h-3" />
                            <span>{exp.location}</span>
                          </span>
                        </div>
                      </div>

                      {/* Description */}
                      <p className={`text-xs sm:text-sm leading-relaxed mb-4 ${
                        darkMode ? 'text-zinc-300' : 'text-zinc-600'
                      }`}>
                        {exp.description}
                      </p>

                      {/* Key Achievements */}
                      <div className="space-y-2 mb-4 text-left">
                        {exp.achievements.map((ach, aIdx) => (
                          <div key={aIdx} className="flex items-start space-x-2 text-xs">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 flex-shrink-0" />
                            <span className={darkMode ? 'text-zinc-300' : 'text-zinc-700'}>{ach}</span>
                          </div>
                        ))}
                      </div>

                      {/* Tech Skills */}
                      <div className={`flex flex-wrap gap-1.5 pt-2 border-t border-zinc-200/40 dark:border-zinc-800/60 ${
                        isEven ? 'sm:justify-end' : 'sm:justify-start'
                      }`}>
                        {exp.skills.map((sk) => (
                          <span
                            key={sk}
                            className={`px-2.5 py-1 rounded-lg text-[10px] font-medium ${
                              darkMode
                                ? 'bg-zinc-800 text-zinc-300'
                                : 'bg-zinc-100 text-zinc-700'
                            }`}
                          >
                            {sk}
                          </span>
                        ))}
                      </div>

                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
