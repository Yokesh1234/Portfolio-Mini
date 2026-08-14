import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PERSONAL_INFO, EXPERIENCES, SKILLS } from '../data/portfolioData';
import { X, Download, Printer, ExternalLink, Mail, MapPin, Globe, CheckCircle2, Check, Loader2 } from 'lucide-react';
import { downloadResumePDF, printResumeDocument } from '../utils/pdfGenerator';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose, darkMode }) => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [isPrinting, setIsPrinting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const fileName = `${PERSONAL_INFO.name.replace(/\s+/g, '_')}_Resume.pdf`;

  const handleDownloadPDF = async () => {
    if (isDownloading) return;
    setIsDownloading(true);
    try {
      const success = await downloadResumePDF(fileName);
      if (success) {
        setIsSuccess(true);
        setTimeout(() => setIsSuccess(false), 3000);
      } else {
        // Fallback to browser print if PDF generation had an issue
        await printResumeDocument();
      }
    } catch (err) {
      console.error('Download PDF error:', err);
      await printResumeDocument();
    } finally {
      setIsDownloading(false);
    }
  };

  const handlePrint = async () => {
    if (isPrinting) return;
    setIsPrinting(true);
    try {
      const printed = await printResumeDocument();
      if (!printed) {
        // If print dialog cannot open in iframe, seamlessly download the PDF
        await downloadResumePDF(fileName);
      }
    } catch (e) {
      console.warn('print error, downloading PDF as fallback:', e);
      await downloadResumePDF(fileName);
    } finally {
      setTimeout(() => setIsPrinting(false), 1500);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto resume-modal-backdrop">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm no-print"
        />

        {/* Modal Paper Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className={`relative w-full max-w-4xl rounded-3xl border shadow-2xl overflow-hidden my-8 z-10 flex flex-col max-h-[90vh] resume-modal-container ${
            darkMode ? 'bg-[#0F0F10] border-zinc-800 text-zinc-100' : 'bg-white border-zinc-200 text-zinc-900'
          }`}
        >
          {/* Top Control Bar */}
          <div className="flex items-center justify-between p-4 px-6 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex-shrink-0 no-print">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-red-500" />
              <span className="w-3 h-3 rounded-full bg-amber-500" />
              <span className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="text-xs font-semibold text-zinc-500 ml-2 font-mono hidden sm:inline">
                {fileName}
              </span>
            </div>

            <div className="flex items-center space-x-2">
              <button
                id="print-resume-btn"
                onClick={handleDownloadPDF}
                disabled={isDownloading}
                className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-500 shadow-xs transition-all disabled:opacity-75 cursor-pointer"
                title="Download PDF to your device"
              >
                {isDownloading ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Generating PDF...</span>
                  </>
                ) : isSuccess ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-300" />
                    <span>Downloaded!</span>
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5" />
                    <span>Save PDF / Download</span>
                  </>
                )}
              </button>

              <button
                id="direct-print-btn"
                onClick={handlePrint}
                disabled={isPrinting || isDownloading}
                className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold border shadow-2xs transition-all cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed ${
                  darkMode
                    ? 'bg-zinc-800/90 hover:bg-zinc-700 active:bg-zinc-800 border-zinc-700 text-zinc-200 hover:text-white'
                    : 'bg-white hover:bg-zinc-50 active:bg-zinc-100 border-zinc-300 text-zinc-800 hover:text-zinc-950'
                }`}
                title="Print document or open print dialog"
              >
                {isPrinting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-indigo-500" />
                    <span>Opening Print...</span>
                  </>
                ) : (
                  <>
                    <Printer className="w-3.5 h-3.5 text-indigo-500" />
                    <span>Print</span>
                  </>
                )}
              </button>

              <button
                id="close-resume-modal-btn"
                onClick={onClose}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 transition-colors"
                title="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Printable Resume Document Sheet */}
          <div id="resume-printable-doc" className="p-8 sm:p-12 overflow-y-auto space-y-8 flex-1 print:p-0 print:overflow-visible">
            
            {/* Header / Contact Info */}
            <div className="border-b border-zinc-200 dark:border-zinc-800 pb-6 space-y-3 resume-section-item">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h1 className="text-3xl font-extrabold tracking-tight">
                    {PERSONAL_INFO.name}
                  </h1>
                  <p className="text-sm font-semibold text-indigo-500">
                    {PERSONAL_INFO.title}
                  </p>
                </div>

                <div className="text-xs space-y-1 text-zinc-500 dark:text-zinc-400">
                  <div className="flex items-center space-x-1.5">
                    <Mail className="w-3.5 h-3.5 text-indigo-500" />
                    <span>{PERSONAL_INFO.email}</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <MapPin className="w-3.5 h-3.5 text-indigo-500" />
                    <span>{PERSONAL_INFO.location}</span>
                  </div>
                </div>
              </div>

              <p className="text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                {PERSONAL_INFO.bio}
              </p>
            </div>

            {/* Experience Section */}
            <div className="space-y-4">
              <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-500 border-b border-indigo-500/20 pb-1">
                Work Experience
              </h2>

              <div className="space-y-6">
                {EXPERIENCES.map((exp) => (
                  <div key={exp.id} className="space-y-2 resume-section-item">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                      <h3 className="text-sm font-bold">
                        {exp.role} <span className="text-indigo-500">@ {exp.company}</span>
                      </h3>
                      <span className="text-xs text-zinc-400 font-mono">
                        {exp.duration} | {exp.location}
                      </span>
                    </div>

                    <p className="text-xs text-zinc-600 dark:text-zinc-400">
                      {exp.description}
                    </p>

                    <ul className="space-y-1 pl-1">
                      {exp.achievements.map((ach, i) => (
                        <li key={i} className="flex items-start space-x-2 text-xs text-zinc-600 dark:text-zinc-300">
                          <CheckCircle2 className="w-3 h-3 text-emerald-500 mt-0.5 flex-shrink-0" />
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Competencies & Skills */}
            <div className="space-y-3 resume-section-item">
              <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-500 border-b border-indigo-500/20 pb-1">
                Technical Skills & Architecture
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="font-bold">Frontend:</span> React, Next.js, TypeScript, Tailwind CSS, Motion, Vue.js, WebSockets
                </div>
                <div>
                  <span className="font-bold">Backend:</span> Node.js, Express, PostgreSQL, Prisma, GraphQL, REST APIs, Redis
                </div>
                <div>
                  <span className="font-bold">AI & Data:</span> Gemini API, Vector Embeddings, RAG, Structured Outputs
                </div>
                <div>
                  <span className="font-bold">DevOps:</span> Docker, Kubernetes, GitHub Actions, AWS, Edge Workers
                </div>
              </div>
            </div>

            {/* Education */}
            <div className="space-y-2 pt-2 border-t border-zinc-200 dark:border-zinc-800 resume-section-item">
              <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-500 border-b border-indigo-500/20 pb-1">
                Education & Credentials
              </h2>
              <div className="flex justify-between items-center text-xs">
                <div>
                  <p className="font-bold">B.S. in Computer Science</p>
                  <p className="text-zinc-500">University of California, Berkeley</p>
                </div>
                <span className="text-zinc-400 font-mono">2015 - 2019</span>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
