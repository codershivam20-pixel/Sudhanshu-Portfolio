import { useState } from 'react';
import {
  Braces,
  Code2,
  Globe,
  Layers,
  LayoutTemplate,
  Palette,
  Plug,
  Sparkles,
} from 'lucide-react';
import { skillsData, type SkillItem } from '../data/portfolio';

type FilterCategory = 'All' | SkillItem['category'];

const categories: FilterCategory[] = [
  'All',
  'AI & Workflow',
  'Frontend',
  'Integration & Design',
];

function SkillIcon({ name }: { name: SkillItem['iconName'] }) {
  const props = { className: 'h-5 w-5', 'aria-hidden': true as const };
  switch (name) {
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'globe':
      return <Globe {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'code':
      return <Code2 {...props} />;
    case 'braces':
      return <Braces {...props} />;
    case 'palette':
      return <Palette {...props} />;
    case 'plug':
      return <Plug {...props} />;
    case 'layout':
      return <LayoutTemplate {...props} />;
  }
}

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');

  const visibleSkills =
    selectedCategory === 'All'
      ? skillsData
      : skillsData.filter((skill) => skill.category === selectedCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-violet-300">Skills</p>
            <h2
              id="skills-heading"
              className="mt-3 text-balance font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-tight tracking-[-0.02em] text-white"
            >
              Tools &amp; capabilities I build with
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Focused on modern web interfaces, clean component structure, and practical AI-assisted app creation.
            </p>
          </div>

          {/* Interactive segmented filter control */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-800/80 bg-[#070b18]/80 p-1"
          >
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-[background-color,color] duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-violet-600/90 to-blue-600/90 text-white shadow-sm'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleSkills.map((skill) => (
            <article
              key={skill.id}
              className="glass-panel glass-panel-hover flex h-full flex-col rounded-2xl p-6"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/20 bg-gradient-to-br from-violet-500/18 to-blue-500/18 text-violet-300">
                <SkillIcon name={skill.iconName} />
              </div>

              <p className="mt-5 text-xs font-medium text-blue-300/85">
                {skill.category}
              </p>

              <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-white">
                {skill.name}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                {skill.summary}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
