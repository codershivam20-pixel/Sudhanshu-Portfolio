import { ArrowRight, ArrowDownRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { HERO_VISUAL_SRC } from '../data/portfolio';
import { SmartImage } from './SmartImage';

const marqueeItems = [
  'Web Development',
  'AI-Powered Web Applications',
  'React & TypeScript',
  'Tailwind CSS',
  'Responsive UI Design',
  'API Integration',
];

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate flex flex-col justify-between overflow-hidden pt-28 pb-12 lg:min-h-[92vh] lg:pt-36 lg:pb-14"
    >
      {/* Animated dark atmospheric background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_65%_at_50%_-10%,rgba(59,130,246,0.16),transparent_60%),linear-gradient(180deg,#04060d_0%,#060a18_60%,#04060d_100%)]" />
        <div className="hero-grid absolute inset-0" />
        <div className="orb-primary absolute -left-24 top-16 h-[26rem] w-[26rem] rounded-full bg-violet-600/24 blur-[120px] md:h-[34rem] md:w-[34rem]" />
        <div className="orb-secondary absolute -right-20 top-36 h-[24rem] w-[24rem] rounded-full bg-blue-600/22 blur-[120px] md:h-[32rem] md:w-[32rem]" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Typography & Actions */}
          <div className="animate-fade-up flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-medium text-violet-300/95">
              {siteConfig.title}
            </p>

            <h1
              id="hero-heading"
              className="mt-4 text-balance font-display text-[clamp(2.5rem,5.2vw,4.25rem)] font-bold leading-[1.06] tracking-[-0.025em] text-white"
            >
              {siteConfig.name}
            </h1>

            <p className="mt-4 text-balance font-display text-[clamp(1.35rem,2.4vw,1.95rem)] font-medium leading-snug tracking-[-0.015em] bg-gradient-to-r from-violet-300 via-indigo-200 to-blue-300 bg-clip-text text-transparent">
              {siteConfig.tagline}
            </p>

            <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-slate-300 sm:text-[17px]">
              {siteConfig.heroIntro}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_rgba(99,102,241,0.65)] transition-[transform,filter] duration-200 hover:brightness-110 active:scale-[0.98] whitespace-nowrap shrink-0"
              >
                <span>Explore My Work</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contact"
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-slate-700/80 bg-[#0b1124]/70 px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur-md transition-[border-color,background-color,transform] duration-200 hover:border-violet-400/55 hover:bg-[#111936]/85 active:scale-[0.98] whitespace-nowrap shrink-0"
              >
                <span>Contact Me</span>
                <ArrowDownRight
                  className="h-4 w-4 text-slate-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right column: Balanced editorial artwork container */}
          <div className="animate-fade-up lg:col-span-5" style={{ animationDelay: '90ms' }}>
            <div className="glass-panel relative h-full min-h-[280px] overflow-hidden rounded-2xl p-2 shadow-[0_28px_70px_-30px_rgba(37,99,235,0.45)] sm:min-h-[340px] lg:min-h-[400px]">
              <div className="relative h-full w-full overflow-hidden rounded-xl">
                <SmartImage
                  src={HERO_VISUAL_SRC}
                  alt="Abstract dark glass architectural prisms illuminated with soft electric blue and violet light"
                  fallbackTitle={siteConfig.name}
                  priority
                  containerClassName="h-full w-full min-h-[264px] sm:min-h-[324px] lg:min-h-full"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04060d]/80 via-[#04060d]/15 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="text-xs font-medium text-slate-300">
                    Selected Focus
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-white">
                    Modern Web &amp; AI Applications
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle horizontal editorial divider ribbon */}
      <div className="mt-16 border-y border-slate-800/70 bg-[#070b18]/50 py-3.5 backdrop-blur-sm lg:mt-20">
        <div className="overflow-hidden">
          <div className="animate-marquee items-center gap-8 text-sm text-slate-400">
            {[...marqueeItems, ...marqueeItems].map((item, idx) => (
              <span key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
                <span>{item}</span>
                <span aria-hidden="true" className="text-violet-400/70">
                  ·
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
