import { ClipboardList, Code2, PenTool, Rocket } from 'lucide-react';
import { workProcessSteps, type WorkProcessStep } from '../data/portfolio';

function ProcessIcon({ name }: { name: WorkProcessStep['iconName'] }) {
  const props = { className: 'h-5 w-5', 'aria-hidden': true as const };
  switch (name) {
    case 'requirements':
      return <ClipboardList {...props} />;
    case 'design':
      return <PenTool {...props} />;
    case 'development':
      return <Code2 {...props} />;
    case 'deployment':
      return <Rocket {...props} />;
  }
}

export function WorkProcess() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-[28rem] -translate-y-1/2 bg-[radial-gradient(ellipse_55%_45%_at_25%_50%,rgba(124,58,237,0.11),transparent_70%)]"
      />

      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-violet-300">My Work Process</p>
          <h2
            id="process-heading"
            className="mt-3 text-balance font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-tight tracking-[-0.02em] text-white"
          >
            A clear, structured approach from idea to launch
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Four focused stages designed to keep every project organized, responsive, and dependable.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {workProcessSteps.map((item) => (
            <article
              key={item.number}
              className="glass-panel glass-panel-hover group flex h-full flex-col rounded-2xl p-6"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/20 bg-gradient-to-br from-violet-500/18 to-blue-500/18 text-violet-300 transition-colors duration-200 group-hover:border-violet-400/45 group-hover:text-white">
                  <ProcessIcon name={item.iconName} />
                </div>

                <span className="font-mono text-sm tabular-nums text-blue-300/90">
                  {item.number}
                </span>
              </div>

              <h3 className="mt-6 font-display text-lg font-semibold leading-snug text-white transition-colors duration-200 group-hover:text-violet-200">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
