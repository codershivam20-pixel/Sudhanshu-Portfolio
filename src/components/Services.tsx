import { ArrowUpRight } from 'lucide-react';
import { servicesData } from '../data/portfolio';

interface ServicesProps {
  onSelectService: (topic: string) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-12 -z-10 h-[28rem] bg-[radial-gradient(ellipse_55%_45%_at_75%_50%,rgba(37,99,235,0.12),transparent_70%)]"
      />

      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-violet-300">What I Do</p>
          <h2
            id="services-heading"
            className="mt-3 text-balance font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-tight tracking-[-0.02em] text-white"
          >
            Websites &amp; AI apps built for real goals
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Select a service below to pre-fill the contact form with your project focus.
          </p>
        </div>

        <div className="mt-12 divide-y divide-slate-800/80 border-y border-slate-800/80">
          {servicesData.map((service) => (
            <div
              key={service.number}
              className="group grid grid-cols-1 items-center gap-4 py-7 transition-colors duration-200 hover:bg-slate-900/25 md:grid-cols-12 md:gap-8 md:px-4"
            >
              <div className="flex items-baseline gap-4 md:col-span-5">
                <span className="font-mono text-sm tabular-nums text-violet-300">
                  {service.number}
                </span>
                <h3 className="font-display text-xl font-semibold text-white transition-colors duration-200 group-hover:text-violet-200 sm:text-2xl">
                  {service.title}
                </h3>
              </div>

              <p className="text-[15px] leading-relaxed text-slate-300 md:col-span-5">
                {service.description}
              </p>

              <div className="flex md:col-span-2 md:justify-end">
                <button
                  type="button"
                  onClick={() => onSelectService(service.topicLabel)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-blue-300 transition-colors duration-200 hover:text-white whitespace-nowrap shrink-0"
                >
                  <span>Discuss</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
