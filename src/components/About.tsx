import { siteConfig } from '../config/siteConfig';
import { ABOUT_VISUAL_SRC, workflowSteps } from '../data/portfolio';
import { SmartImage } from './SmartImage';

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial workspace photo */}
          <div className="lg:col-span-5">
            <div className="glass-panel h-full overflow-hidden rounded-2xl p-2">
              <div className="relative h-full overflow-hidden rounded-xl">
                <SmartImage
                  src={ABOUT_VISUAL_SRC}
                  alt="Minimalist developer workspace at night illuminated with subtle cool blue and violet laptop glow"
                  fallbackTitle="Developer Workspace"
                  containerClassName="aspect-[4/3] w-full lg:aspect-auto lg:h-full lg:min-h-[380px]"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04060d]/60 via-transparent to-transparent"
                />
              </div>
            </div>
          </div>

          {/* Honest About prose and working process */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-medium text-violet-300">About Me</p>
            <h2
              id="about-heading"
              className="mt-3 text-balance font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-tight tracking-[-0.02em] text-white"
            >
              Building thoughtful web apps with clarity and purpose
            </h2>

            <p className="mt-6 max-w-[65ch] text-base leading-[1.75] text-slate-300 sm:text-[17px]">
              {siteConfig.aboutIntro}
            </p>

            {/* Clean horizontal hairline divider + 4-step workflow */}
            <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-slate-800/80 pt-8 sm:grid-cols-2">
              {workflowSteps.map((item) => (
                <div key={item.step} className="space-y-1.5">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs tabular-nums text-blue-300">
                      {item.step}.
                    </span>
                    <h3 className="font-display text-base font-semibold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
