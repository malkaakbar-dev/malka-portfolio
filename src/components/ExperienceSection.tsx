import {Plus, Trash2} from 'lucide-react';
import type {AchievementItem} from '../types';

interface ExperienceSectionProps {
  achievements: AchievementItem[];
  onOpenAddModal: () => void;
  onRemoveAchievement: (id: string) => void;
}

export function ExperienceSection({
  achievements,
  onOpenAddModal,
  onRemoveAchievement,
}: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="relative py-24 md:py-28 bg-white"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="reveal-section flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-sm text-[#8C7040] font-medium mb-3">05. Continuous Growth</p>
            <h2
              id="experience-heading"
              className="font-editorial text-[clamp(2.25rem,3.6vw,3.25rem)] leading-[1.08] font-semibold text-[#292633]"
            >
              Experience &amp; Achievements
            </h2>
            <p className="mt-4 text-sm md:text-[15px] text-[#5A5568] leading-relaxed">
              A dedicated space for authentic certifications, workshops, seminars, and milestones.
              Edit or add entries anytime as your journey grows.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenAddModal}
            className="self-start md:self-auto btn-luxe inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F1ECFA] text-[#292633] text-sm font-medium hover:bg-[#E6DDF5] cursor-pointer whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4 text-[#8C7040]" aria-hidden="true" />
            Add Entry
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((item) => (
            <article
              key={item.id}
              className={`reveal-card group rounded-2xl p-7 border flex flex-col justify-between transition-colors ${
                item.isTemplate
                  ? 'bg-[#FFF8ED]/55 border-dashed border-[#D6C19A]/70'
                  : 'bg-white border-[#EAE2F3] editorial-card'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-4 text-xs mb-3">
                  <p className="text-[#8C7040] font-medium">
                    <span>{item.kind}</span>
                    <span aria-hidden="true" className="mx-2 text-[#D6C19A]">
                      ·
                    </span>
                    <span className="text-[#5A5568] font-normal">{item.timeframe}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => onRemoveAchievement(item.id)}
                    aria-label={`Remove ${item.title}`}
                    className="opacity-60 hover:opacity-100 text-[#5A5568] hover:text-[#292633] p-1 rounded-md transition-opacity cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <h3 className="font-editorial text-2xl font-semibold text-[#292633] leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-[#5A5568] font-medium mt-1">{item.organization}</p>
                <p className="mt-3 text-sm leading-[1.72] text-[#5A5568]">{item.summary}</p>
              </div>

              {item.isTemplate && (
                <div className="mt-5 pt-4 border-t border-[#EDE2CF]">
                  <button
                    type="button"
                    onClick={onOpenAddModal}
                    className="text-xs font-medium text-[#8C7040] hover:text-[#292633] transition-colors cursor-pointer"
                  >
                    Replace with your authentic milestone →
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>

        {achievements.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[#D6C19A]/70 bg-[#FFF8ED]/45 p-12 text-center">
            <p className="font-editorial text-2xl text-[#292633]">No entries added yet</p>
            <p className="text-sm text-[#5A5568] mt-2">
              Use &ldquo;Add Entry&rdquo; to record certifications, workshops, or milestones.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
