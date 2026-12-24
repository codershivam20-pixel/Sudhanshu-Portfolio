import { ArrowUpRight, Eye } from 'lucide-react';
import { projectsData, type ProjectItem } from '../data/portfolio';
import { SmartImage } from './SmartImage';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function Projects({ onSelectProject }: ProjectsProps) {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-[30rem] -translate-y-1/2 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(124,58,237,0.11),transparent_70%)]"
      />

      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-violet-300">Featured Projects</p>
          <h2
            id="projects-heading"
            className="mt-3 text-balance font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-tight tracking-[-0.02em] text-white"
          >
            Selected AI-powered web applications
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Live projects focused on practical everyday learning and productivity workflows.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {projectsData.map((project) => (
            <article
              key={project.id}
              className="glass-panel glass-panel-hover group flex h-full flex-col overflow-hidden rounded-2xl p-3"
            >
              {/* Preview Artwork */}
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                aria-label={`Inspect preview details for ${project.title}`}
                className="relative block w-full overflow-hidden rounded-xl text-left focus-visible:outline-offset-2"
              >
                <SmartImage
                  src={project.imageSrc}
                  alt={project.imageAlt}
                  fallbackTitle={project.title}
                  fallbackGradient={project.accentGradient}
                  containerClassName="aspect-[16/9] w-full"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04060d]/70 via-transparent to-transparent"
                />
                <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-lg bg-[#04060d]/80 px-3 py-1.5 text-xs font-medium text-slate-100 backdrop-blur-md transition-colors duration-200 group-hover:bg-violet-600/90">
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Preview</span>
                </span>
              </button>

              {/* Card Body */}
              <div className="flex flex-1 flex-col px-3 pb-3 pt-6">
                {/* Quiet unboxed metadata line */}
                <p className="text-xs font-medium text-blue-300/90">
                  {project.verifiedTags.join(' · ')}
                </p>

                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
                  {project.title}
                </h3>

                <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
                  {project.description}
                </p>

                {project.showHighlightsOnCard && project.highlights.length > 0 && (
                  <ul
                    aria-label={`${project.title} key features`}
                    className="mt-4 grid grid-cols-1 gap-x-4 gap-y-1.5 text-xs leading-relaxed text-slate-300 sm:grid-cols-2"
                  >
                    {project.highlights.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-0.5 text-violet-400"
                        >
                          ·
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <p className="mt-3 text-xs leading-relaxed text-slate-400">
                  {project.credit}
                </p>

                <p className="mt-3 break-all font-mono text-xs text-slate-400">
                  {project.displayUrl}
                </p>

                <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-[filter,transform] duration-200 hover:brightness-110 active:scale-[0.98] whitespace-nowrap shrink-0"
                  >
                    <span>{project.ctaLabel ?? 'View Live Project'}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/50 px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors duration-200 hover:border-violet-400/50 hover:text-white whitespace-nowrap shrink-0"
                  >
                    Project Details
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
