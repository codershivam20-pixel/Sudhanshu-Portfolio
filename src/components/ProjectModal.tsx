import { useEffect, useRef } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { SmartImage } from './SmartImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Scrim backdrop */}
      <button
        type="button"
        aria-label="Close project preview"
        onClick={onClose}
        className="absolute inset-0 bg-[#020308]/85 backdrop-blur-md"
      />

      {/* Dialog panel */}
      <div className="animate-modal-in glass-panel relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl p-4 shadow-[0_32px_90px_-20px_rgba(37,99,235,0.45)] sm:p-6">
        <div className="flex items-start justify-between gap-4 pb-4">
          <div>
            <p className="text-xs font-medium text-blue-300">
              {project.verifiedTags.join(' · ')}
            </p>
            <h3
              id="project-modal-title"
              className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/70 text-slate-200 transition-colors hover:border-violet-400/60 hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-800/80">
          <SmartImage
            src={project.imageSrc}
            alt={project.imageAlt}
            fallbackTitle={project.title}
            fallbackGradient={project.accentGradient}
            containerClassName="aspect-[16/9] w-full"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="mt-6 space-y-5">
          <div>
            <h4 className="text-sm font-semibold text-white">Overview</h4>
            <p className="mt-2 text-[15px] leading-relaxed text-slate-300">
              {project.description}
            </p>
            <p className="mt-3 text-sm text-slate-400">
              {project.credit}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Included Features</h4>
            <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {project.highlights.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-2.5 text-sm text-slate-300"
                >
                  <Check
                    className="h-4 w-4 shrink-0 text-violet-400"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3 border-t border-slate-800/80 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <span className="break-all font-mono text-xs text-slate-400">
              {project.liveUrl}
            </span>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-700/80 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white whitespace-nowrap shrink-0"
              >
                Close
              </button>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2 text-sm font-semibold text-white transition-[filter] duration-200 hover:brightness-110 whitespace-nowrap shrink-0"
              >
                <span>{project.ctaLabel ?? 'View Live Project'}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
