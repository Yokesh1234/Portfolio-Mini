import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SKILLS } from '../data/portfolioData';
import { SkillCategory, Skill } from '../types';
import { 
  Code2, 
  FileCode2, 
  Palette, 
  Layers, 
  Server, 
  Database, 
  Network, 
  Zap, 
  Figma, 
  Sparkles, 
  Eye, 
  Box, 
  GitBranch, 
  Cloud, 
  Bot, 
  Cpu,
  Search,
  CheckCircle
} from 'lucide-react';

interface SkillsProps {
  darkMode: boolean;
}

const CATEGORIES: SkillCategory[] = ['All', 'Frontend', 'Backend', 'UI/UX', 'DevOps', 'AI'];

export const Skills: React.FC<SkillsProps> = ({ darkMode }) => {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2': return <Code2 className="w-5 h-5" />;
      case 'FileCode2': return <FileCode2 className="w-5 h-5" />;
      case 'Palette': return <Palette className="w-5 h-5" />;
      case 'Layers': return <Layers className="w-5 h-5" />;
      case 'Server': return <Server className="w-5 h-5" />;
      case 'Database': return <Database className="w-5 h-5" />;
      case 'Network': return <Network className="w-5 h-5" />;
      case 'Zap': return <Zap className="w-5 h-5" />;
      case 'Figma': return <Figma className="w-5 h-5" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5" />;
      case 'Eye': return <Eye className="w-5 h-5" />;
      case 'Box': return <Box className="w-5 h-5" />;
      case 'GitBranch': return <GitBranch className="w-5 h-5" />;
      case 'Cloud': return <Cloud className="w-5 h-5" />;
      case 'Bot': return <Bot className="w-5 h-5" />;
      case 'Cpu': return <Cpu className="w-5 h-5" />;
      default: return <Code2 className="w-5 h-5" />;
    }
  };

  const filteredSkills = SKILLS.filter((skill) => {
    const matchesCategory = selectedCategory === 'All' || skill.category === selectedCategory;
    const matchesQuery = searchQuery === '' || 
      skill.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      skill.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-500">
            Technical Proficiency
          </p>
          <h2 className={`text-3xl sm:text-4xl font-bold tracking-tight ${
            darkMode ? 'text-white' : 'text-zinc-900'
          }`}>
            Skills & Expertise
          </h2>
          <p className={`text-base ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
            Battle-tested technologies across modern full stack web development, design systems, and AI APIs.
          </p>
        </div>

        {/* Filter Controls */}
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
                  id={`skill-category-btn-${cat.toLowerCase().replace('/', '-')}`}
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

          {/* Search Input */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input
              id="skill-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skill or framework..."
              className={`w-full pl-9 pr-4 py-2 rounded-xl text-xs border focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-colors ${
                darkMode
                  ? 'bg-zinc-900 border-zinc-800 text-white placeholder-zinc-500'
                  : 'bg-white border-zinc-200 text-zinc-900 placeholder-zinc-400 shadow-xs'
              }`}
            />
          </div>
        </div>

        {/* Skill Cards Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -4 }}
                className={`p-6 rounded-2xl border transition-all duration-200 relative group ${
                  darkMode
                    ? 'bg-zinc-900/60 border-zinc-800 hover:border-indigo-500/40 hover:bg-zinc-900'
                    : 'bg-white border-zinc-200 hover:border-indigo-400 shadow-xs hover:shadow-md'
                }`}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-600/10 text-indigo-500 flex items-center justify-center transition-transform group-hover:scale-110 duration-200">
                      {getIcon(skill.iconName)}
                    </div>
                    <div>
                      <h3 className={`text-base font-bold ${darkMode ? 'text-white' : 'text-zinc-900'}`}>
                        {skill.name}
                      </h3>
                      <span className="text-[11px] text-indigo-500 font-medium">
                        {skill.category} • {skill.years} yrs exp
                      </span>
                    </div>
                  </div>

                  <span className="text-xs font-bold font-mono text-zinc-400">
                    {skill.level}%
                  </span>
                </div>

                {/* Description */}
                <p className={`text-xs leading-relaxed mb-4 ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
                  {skill.description}
                </p>

                {/* Progress Bar */}
                <div className="w-full bg-zinc-200 dark:bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className="bg-indigo-600 h-full rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredSkills.length === 0 && (
          <div className="text-center py-12 text-zinc-400">
            No matching skills found for "{searchQuery}".
          </div>
        )}

      </div>
    </section>
  );
};
