import React, { useEffect } from 'react';
import { X, ExternalLink, CheckCircle2 } from './LucideIcons';
import { Github } from './Icons';

export const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const isAgentic = project.category === 'Agentic AI';

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md overflow-hidden animate-fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="relative flex w-full max-w-4xl max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-3rem)] flex-col bg-[#090e1a] rounded-3xl border border-white/10 shadow-2xl overflow-hidden"
      >
        
        {/* Modal Close Button */}
        <button
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-3 right-3 z-20 p-2 rounded-full bg-black/70 text-slate-300 hover:text-white hover:bg-black/90 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Project preview and title */}
        <div className="flex shrink-0 flex-col border-b border-white/10 bg-slate-950/40 sm:flex-row">
          <div className="aspect-video w-full shrink-0 overflow-hidden bg-slate-950 sm:aspect-auto sm:min-h-52 sm:w-[42%]">
            <img
              src={project.image}
              alt={`${project.title} preview`}
              className="h-full w-full object-contain"
            />
          </div>
          <div className="flex flex-1 flex-col justify-center gap-3 p-5 sm:p-7 sm:pr-14">
            <span
              className={`text-xs font-mono font-bold uppercase px-3 py-1 rounded-full border inline-block ${
                isAgentic
                  ? 'bg-purple-950/80 text-purple-300 border-purple-500/40'
                  : 'bg-cyan-950/80 text-cyan-300 border-cyan-500/40'
              }`}
            >
              {project.category}
            </span>
            <h2 id="project-modal-title" className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              {project.title}
            </h2>
            {project.tagline && (
              <p className="text-sm sm:text-base text-cyan-300 font-medium leading-6">
                {project.tagline}
              </p>
            )}
          </div>
        </div>

        {/* Modal Body */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-5 sm:p-8 space-y-6">

          <div className="space-y-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">
              Architectural Overview
            </h4>
            <p className="text-sm sm:text-base text-slate-200 leading-7 whitespace-pre-line">
              {project.description}
            </p>
          </div>

          {/* Key Engineering Features */}
          {project.features && project.features.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">
                Key Engineering Highlights
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.features.map((feat, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-slate-900/80 border border-white/5 flex items-start gap-2.5 text-xs text-slate-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tech Stack Chips */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">
              Technologies & Tools
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tags?.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-lg text-xs font-mono bg-slate-800 text-slate-200 border border-white/10"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Action Links */}
          <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2.5 rounded-xl font-semibold text-xs glass-panel border border-white/10 text-white hover:border-cyan-400/40 transition-all flex items-center gap-2"
                >
                  <Github className="w-4 h-4 text-cyan-400" />
                  <span className="font-mono">{project.githubUrl.replace(/^https?:\/\//, '')}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </a>
              )}
              {project.liveUrl && project.liveUrl !== '#' && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2.5 rounded-xl font-semibold text-xs bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-md shadow-cyan-500/20 transition-all flex items-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Open Live Application</span>
                </a>
              )}
            </div>

            <button
              onClick={onClose}
              className="text-xs text-slate-400 hover:text-white transition-colors"
            >
              Close Preview
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
