import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';
import { 
  X, 
  ExternalLink, 
  Github, 
  CheckCircle2, 
  Sparkles, 
  Layers, 
  BarChart3, 
  ChevronLeft, 
  ChevronRight 
} from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  darkMode: boolean;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, darkMode }) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!project) return null;

  const images = project.gallery && project.gallery.length > 0 ? project.gallery : [project.image];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className={`relative w-full max-w-4xl rounded-3xl border shadow-2xl overflow-hidden my-8 z-10 max-h-[90vh] flex flex-col ${
            darkMode
              ? 'bg-[#0F0F10] border-zinc-800 text-white'
              : 'bg-white border-zinc-200 text-zinc-900'
          }`}
        >
          {/* Header Close Button */}
          <button
            id="close-project-modal-btn"
            onClick={onClose}
            className={`absolute top-4 right-4 z-20 p-2 rounded-full backdrop-blur-md transition-colors ${
              darkMode
                ? 'bg-black/40 hover:bg-black/70 text-white border border-white/10'
                : 'bg-white/80 hover:bg-white text-zinc-800 border border-zinc-200 shadow-md'
            }`}
          >
            <X className="w-5 h-5" />
          </button>

          {/* Gallery View Header */}
          <div className="relative aspect-video w-full bg-zinc-950 overflow-hidden flex-shrink-0">
            <img
              src={images[activeImageIndex]}
              alt={project.title}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

            {/* Next / Prev Gallery Navigation if multiple */}
            {images.length > 1 && (
              <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none">
                <button
                  onClick={() => setActiveImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))}
                  className="pointer-events-auto p-2 rounded-full bg-black/50 text-white hover:bg-black/80 border border-white/20 backdrop-blur-md"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setActiveImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))}
                  className="pointer-events-auto p-2 rounded-full bg-black/50 text-white hover:bg-black/80 border border-white/20 backdrop-blur-md"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}

            {/* Category & Title Banner */}
            <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
              <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-indigo-600 text-white">
                {project.category}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                {project.title}
              </h2>
            </div>
          </div>

          {/* Scrollable Modal Content */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-8 flex-1">
            
            {/* Description */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-500">
                Overview & Architecture
              </h3>
              <p className={`text-sm sm:text-base leading-relaxed ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                {project.fullDescription}
              </p>
            </div>

            {/* Impact Metrics Grid */}
            {project.metrics && project.metrics.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-500">
                  Impact & Key Metrics
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {project.metrics.map((metric, idx) => (
                    <div
                      key={idx}
                      className={`p-4 rounded-2xl border ${
                        darkMode ? 'bg-zinc-900/80 border-zinc-800' : 'bg-zinc-50 border-zinc-200'
                      }`}
                    >
                      <p className="text-xl sm:text-2xl font-extrabold text-indigo-500">
                        {metric.value}
                      </p>
                      <p className={`text-xs font-medium mt-0.5 ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Highlights */}
            {project.highlights && project.highlights.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-500">
                  Engineering Highlights
                </h3>
                <ul className="space-y-2">
                  {project.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start space-x-2 text-xs sm:text-sm">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span className={darkMode ? 'text-zinc-300' : 'text-zinc-700'}>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tech Stack */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-500">
                Technologies Used
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className={`px-3 py-1 rounded-lg text-xs font-medium border ${
                      darkMode
                        ? 'bg-zinc-900 border-zinc-800 text-zinc-300'
                        : 'bg-zinc-100 border-zinc-200 text-zinc-800'
                    }`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer Action Links */}
            <div className="pt-4 border-t border-zinc-800/20 dark:border-zinc-800 flex flex-wrap items-center justify-end gap-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
                  darkMode
                    ? 'bg-zinc-900 border-zinc-800 text-white hover:bg-zinc-800'
                    : 'bg-zinc-100 border-zinc-200 text-zinc-900 hover:bg-zinc-200'
                }`}
              >
                <Github className="w-4 h-4" />
                <span>Source Code</span>
              </a>

              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-500 shadow-md transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Launch Live App</span>
              </a>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
