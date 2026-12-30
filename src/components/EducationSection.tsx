import {BookOpen, Compass, GraduationCap} from 'lucide-react';
import {PROFILE_COPY} from '../data/portfolioData';

const TRACK_ICONS = [GraduationCap, Compass, BookOpen];

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative py-24 md:py-28 bg-[#F1ECFA]/45 border-y border-[#E6DDF5]"
      aria-labelledby="education-heading"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Heading Side */}
          <div className="lg:col-span-5 reveal-section">
            <p className="text-sm text-[#8C7040] font-medium mb-3">04. Academic Journey</p>
            <h2
              id="education-heading"
              className="font-editorial text-[clamp(2.25rem,3.6vw,3.25rem)] leading-[1.08] font-semibold text-[#292633]"
            >
              Education &amp; Intellectual Path
            </h2>
            <p className="mt-5 text-[15px] leading-[1.78] text-[#5A5568] max-w-md">
              Bridging formal legal education with self-directed curiosity in artificial
              intelligence and modern web development.
            </p>
          </div>

          {/* Minimal Vertical Timeline */}
          <div className="lg:col-span-7 reveal-section">
            <div className="relative pl-8 sm:pl-10">
              {/* Hairline vertical timeline track */}
              <div
                aria-hidden="true"
                className="absolute left-[11px] top-3 bottom-3 w-px bg-gradient-to-b from-[#D6C19A] via-[#C9BCE0] to-transparent"
              />

              {/* Primary University Card */}
              <div className="relative mb-8">
                <span
                  aria-hidden="true"
                  className="absolute -left-8 sm:-left-10 top-6 w-[22px] h-[22px] rounded-full bg-white border border-[#D6C19A] flex items-center justify-center"
                >
                  <span className="w-2 h-2 rounded-full bg-[#292633]" />
                </span>

                <div className="rounded-2xl bg-white p-7 md:p-8 border border-[#EAE2F3]">
                  <p className="text-xs text-[#8C7040] font-medium">
                    Higher Education <span aria-hidden="true" className="mx-1.5">·</span> Law (LLB)
                  </p>
                  <h3 className="mt-2 font-editorial text-2xl md:text-3xl font-semibold text-[#292633]">
                    {PROFILE_COPY.education.university}
                  </h3>
                  <p className="mt-3 text-sm md:text-[15px] leading-[1.75] text-[#5A5568]">
                    Field of Interest: <span className="text-[#292633] font-medium">Law (LLB)</span>
                    . Building strong foundations in legal research, critical thinking, ethics, and
                    clear written communication alongside emerging technology studies.
                  </p>
                </div>
              </div>

              {/* Parallel Interdisciplinary Focus Tracks */}
              <div className="space-y-6">
                {PROFILE_COPY.education.focusTracks.map((track, idx) => {
                  const Icon = TRACK_ICONS[idx % TRACK_ICONS.length];
                  return (
                    <div key={track.title} className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-8 sm:-left-10 top-5 w-[22px] h-[22px] rounded-full bg-[#FFF8ED] border border-[#D6C19A]/70 flex items-center justify-center"
                      >
                        <Icon className="w-3 h-3 text-[#8C7040]" />
                      </span>
                      <div className="rounded-2xl bg-white/80 p-6 border border-[#EAE2F3]/80">
                        <h4 className="font-editorial text-xl font-semibold text-[#292633]">
                          {track.title}
                        </h4>
                        <p className="mt-2 text-sm leading-[1.7] text-[#5A5568]">{track.detail}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
