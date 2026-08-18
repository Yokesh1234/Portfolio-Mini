import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  X, 
  Command, 
  FolderGit2, 
  Code2, 
  Briefcase, 
  Mail, 
  FileText, 
  Sun, 
  Moon,
  ArrowRight
} from 'lucide-react';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
  setDarkMode: (value: boolean | ((prev: boolean) => boolean)) => void;
  onOpenResumeModal: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  darkMode,
  setDarkMode,
  onOpenResumeModal,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // Open
          setQuery('');
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const scrollToSection = (id: string) => {
    onClose();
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

  const COMMANDS = [
    {
      id: 'nav-projects',
      label: 'Jump to Projects',
      category: 'Navigation',
      icon: <FolderGit2 className="w-4 h-4 text-indigo-500" />,
      action: () => scrollToSection('projects'),
    },
    {
      id: 'nav-skills',
      label: 'Jump to Skills & Frameworks',
      category: 'Navigation',
      icon: <Code2 className="w-4 h-4 text-indigo-500" />,
      action: () => scrollToSection('skills'),
    },
    {
      id: 'nav-experience',
      label: 'Jump to Experience Timeline',
      category: 'Navigation',
      icon: <Briefcase className="w-4 h-4 text-indigo-500" />,
      action: () => scrollToSection('experience'),
    },
    {
      id: 'nav-contact',
      label: 'Jump to Contact Form',
      category: 'Navigation',
      icon: <Mail className="w-4 h-4 text-indigo-500" />,
      action: () => scrollToSection('contact'),
    },
    {
      id: 'cmd-resume',
      label: 'View / Download Resume',
      category: 'Actions',
      icon: <FileText className="w-4 h-4 text-emerald-500" />,
      action: () => {
        onClose();
        onOpenResumeModal();
      },
    },
    {
      id: 'cmd-theme',
      label: darkMode ? 'Switch to Light Theme' : 'Switch to Dark Theme',
      category: 'Preferences',
      icon: darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />,
      action: () => {
        setDarkMode((prev) => !prev);
        onClose();
      },
    },
  ];

  const filtered = COMMANDS.filter((cmd) =>
    cmd.label.toLowerCase().includes(query.toLowerCase()) ||
    cmd.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Command Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -10 }}
          className={`relative w-full max-w-xl rounded-2xl border shadow-2xl overflow-hidden z-10 ${
            darkMode ? 'bg-[#0F0F10] border-zinc-800 text-white' : 'bg-white border-zinc-200 text-zinc-900'
          }`}
        >
          {/* Input Header */}
          <div className="flex items-center px-4 py-3.5 border-b border-zinc-200 dark:border-zinc-800">
            <Search className="w-4 h-4 text-zinc-400 mr-3" />
            <input
              id="command-palette-input"
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type a command or section name..."
              className={`w-full bg-transparent text-sm focus:outline-none placeholder-zinc-500 ${
                darkMode ? 'text-white' : 'text-zinc-900'
              }`}
            />
            <button
              id="close-command-palette-btn"
              onClick={onClose}
              className="p-1 rounded-md text-zinc-400 hover:text-zinc-200"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Items List */}
          <div className="max-h-72 overflow-y-auto p-2 space-y-1">
            {filtered.map((cmd) => (
              <button
                key={cmd.id}
                id={`cmd-item-${cmd.id}`}
                onClick={cmd.action}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-colors ${
                  darkMode
                    ? 'hover:bg-zinc-800/80 text-zinc-200'
                    : 'hover:bg-zinc-100 text-zinc-800'
                }`}
              >
                <div className="flex items-center space-x-3">
                  {cmd.icon}
                  <span>{cmd.label}</span>
                </div>
                <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-mono">
                  {cmd.category}
                </span>
              </button>
            ))}

            {filtered.length === 0 && (
              <div className="p-6 text-center text-xs text-zinc-500">
                No matching actions found.
              </div>
            )}
          </div>

          {/* Footer keyboard helper */}
          <div className="px-4 py-2 border-t border-zinc-200 dark:border-zinc-800/80 bg-zinc-50 dark:bg-zinc-950 flex items-center justify-between text-[11px] text-zinc-500">
            <span>Navigation Shortcut</span>
            <div className="flex items-center space-x-2">
              <span className="px-1.5 py-0.5 rounded border border-zinc-300 dark:border-zinc-700 font-mono">ESC to exit</span>
            </div>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
