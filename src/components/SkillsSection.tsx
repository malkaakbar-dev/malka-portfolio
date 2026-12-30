import {
  Bot,
  Code2,
  GitBranch,
  Layout,
  Palette,
  Scale,
  Smartphone,
  Sparkles,
  Wrench,
} from 'lucide-react';
import {SKILLS_LIST} from '../data/portfolioData';

const SKILL_ICON_MAP = {
  html: Code2,
  css: Palette,
  javascript: Code2,
  ai: Bot,
  'ai-tools': Wrench,
  'responsive-design': Smartphone,
  'ui-ux': Layout,
  'git-github': GitBranch,
  research: Scale,
} as const;

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative py-24 md:py-28 bg-[#FFF8ED]/65 border-y border-[#F0E6D6]"
      aria-labelledby="skills-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-12 w-72 h-72 rounded-full bg-[#E6DDF5]/45 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="reveal-section flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-sm text-[#8C7040] font-medium mb-3">02. Capabilities &amp; Focus</p>
            <h2
              id="skills-heading"
              className="font-editorial text-[clamp(2.25rem,3.6vw,3.25rem)] leading-[1.08] font-semibold text-[#292633]"
            >
              Skills &amp; Areas of Study
            </h2>
          </div>
          <p className="text-sm text-[#5A5568] max-w-sm leading-relaxed">
            Honest focus areas reflecting ongoing learning across web technologies, artificial
            intelligence, and legal research.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILLS_LIST.map((skill, idx) => {
            const IconComponent =
              SKILL_ICON_MAP[skill.id as keyof typeof SKILL_ICON_MAP] || Sparkles;
            const hasExplicitLevel = typeof skill.level === 'number';

            return (
              <article
                key={skill.id}
                className="reveal-card editorial-card group rounded-2xl bg-white p-7 border border-[#EAE2F3] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-[#F1ECFA] flex items-center justify-center text-[#292633] transition-colors duration-200 group-hover:bg-[#E6DDF5]">
                      <IconComponent className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs text-[#8C7040] font-medium tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>

                  <p className="text-xs text-[#8C7040] mb-1.5">{skill.area}</p>
                  <h3 className="font-editorial text-2xl font-semibold text-[#292633] leading-tight">
                    {skill.name}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.7] text-[#5A5568]">
                    {skill.description}
                  </p>
                </div>

                {/* Progress bar renders ONLY when an authentic numeric level is explicitly provided */}
                {hasExplicitLevel ? (
                  <div className="mt-6 pt-4 border-t border-[#F1ECFA]">
                    <div className="flex items-center justify-between text-xs text-[#5A5568] mb-2">
                      <span>Self-assessed focus</span>
                      <span className="tabular-nums font-medium text-[#292633]">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#F1ECFA] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#292633] to-[#8C7040] origin-left transition-transform duration-700"
                        style={{transform: `scaleX(${Math.min(100, Math.max(0, skill.level!)) / 100})`}}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="mt-6 pt-4 border-t border-[#F1ECFA]">
                    <div
                      aria-hidden="true"
                      className="h-[2px] w-full bg-[#F1ECFA] rounded-full overflow-hidden"
                    >
                      <div className="h-full w-full bg-gradient-to-r from-[#D6C19A] via-[#E6DDF5] to-[#292633]/40 origin-left scale-x-[0.22] group-hover:scale-x-100 transition-transform duration-500 ease-out" />
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
