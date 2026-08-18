import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectCategory, Project } from '../types';
import { ProjectModal } from './ProjectModal';
import { 
  Github, 
  ExternalLink, 
  Search, 
  Sparkles, 
  ArrowUpRight, 
  Info 
} from 'lucide-react';

interface ProjectsProps {
  darkMode: boolean;
}

const CATEGORIES: ProjectCategory[] = ['All', 'Full Stack', 'AI & ML', 'Design Systems', 'Mobile & Web'];

export const Projects: React.FC<ProjectsProps> = ({ darkMode }) => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProjectModal, setActiveProjectModal] = useState<Project | null>(null);

  const filteredProjects = PROJECTS.filter((proj) => {
    const matchesCategory = selectedCategory === 'All' || proj.category === selectedCategory;
    const matchesSearch = searchQuery === '' ||
      proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.techStack.some((tech) => tech.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-500">
            Featured Portfolio
          </p>
          <h2 className={`text-3xl sm:text-4xl font-bold tracking-tight ${
            darkMode ? 'text-white' : 'text-zinc-900'
          }`}>
            Crafted with Precision
          </h2>
          <p className={`text-base ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
            A selection of production-ready applications, AI tools, and design systems built for scale and user experience.
          </p>
        </div>

        {/* Filter Bar & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-2xl border w-full md:w-auto"
            style={{
              backgroundColor: darkMode ? 'rgba(24, 24, 27, 0.6)' : 'rgba(255, 255, 255, 0.8)',
              borderColor: darkMode ? 'rgba(39, 39, 42, 0.8)' : 'rgba(229, 231, 235, 0.8)',
            }}
          >
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  id={`project-cat-btn-${cat.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all duration-200 ${
                    isSelected
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : darkMode
                      ? 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'
                      : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input
              id="project-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects by tech..."
              className={`w-full pl-9 pr-4 py-2 rounded-xl text-xs border focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-colors ${
                darkMode
                  ? 'bg-zinc-900 border-zinc-800 text-white placeholder-zinc-500'
                  : 'bg-white border-zinc-200 text-zinc-900 placeholder-zinc-400 shadow-xs'
              }`}
            />
          </div>
        </div>

        {/* Projects Grid: 3 cols desktop, 2 cols tablet, 1 col mobile */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className={`rounded-3xl border overflow-hidden flex flex-col transition-all duration-300 group ${
                  darkMode
                    ? 'bg-zinc-900/60 border-zinc-800 hover:border-indigo-500/50 hover:shadow-2xl hover:shadow-indigo-500/10'
                    : 'bg-white border-zinc-200 shadow-xs hover:shadow-xl hover:border-indigo-300'
                }`}
              >
                {/* Image Thumbnail Container */}
                <div 
                  className="relative aspect-video overflow-hidden cursor-pointer bg-zinc-950"
                  onClick={() => setActiveProjectModal(project)}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity" />

                  {/* Category Pill */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-indigo-600/90 text-white backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>

                  {/* Quick View Button on Hover */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-black/40 backdrop-blur-xs">
                    <span className="px-4 py-2 rounded-xl text-xs font-semibold bg-white text-zinc-900 shadow-lg flex items-center space-x-1.5">
                      <Info className="w-3.5 h-3.5 text-indigo-600" />
                      <span>View Case Study</span>
                    </span>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 
                      onClick={() => setActiveProjectModal(project)}
                      className={`text-lg font-bold cursor-pointer group-hover:text-indigo-500 transition-colors ${
                        darkMode ? 'text-white' : 'text-zinc-900'
                      }`}
                    >
                      {project.title}
                    </h3>
                    <p className={`text-xs leading-relaxed line-clamp-2 ${
                      darkMode ? 'text-zinc-400' : 'text-zinc-600'
                    }`}>
                      {project.shortDescription}
                    </p>
                  </div>

                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-medium ${
                          darkMode
                            ? 'bg-zinc-800/80 text-zinc-300'
                            : 'bg-zinc-100 text-zinc-700'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 4 && (
                      <span className="text-[10px] text-zinc-400 self-center pl-1 font-mono">
                        +{project.techStack.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Action Bar Buttons */}
                  <div className="pt-4 border-t border-zinc-200/60 dark:border-zinc-800/80 flex items-center justify-between">
                    <button
                      id={`project-details-btn-${project.id}`}
                      onClick={() => setActiveProjectModal(project)}
                      className="text-xs font-semibold text-indigo-500 hover:text-indigo-400 flex items-center space-x-1"
                    >
                      <span>Explore Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center space-x-2">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="View GitHub Repository"
                        className={`p-2 rounded-lg transition-colors ${
                          darkMode ? 'text-zinc-400 hover:text-white hover:bg-zinc-800' : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100'
                        }`}
                      >
                        <Github className="w-4 h-4" />
                      </a>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Open Live Preview"
                        className="p-2 rounded-lg text-indigo-500 hover:bg-indigo-500/10 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12 text-zinc-400">
            No projects found matching current filters.
          </div>
        )}

        {/* Project Detail Modal */}
        <ProjectModal
          project={activeProjectModal}
          onClose={() => setActiveProjectModal(null)}
          darkMode={darkMode}
        />

      </div>
    </section>
  );
};
