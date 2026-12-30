import {ABOUT_INTERESTS, PROFILE_COPY} from '../data/portfolioData';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-24 md:py-28 bg-white"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Editorial Left Column */}
          <div className="lg:col-span-5 reveal-section">
            <p className="text-sm text-[#8C7040] font-medium mb-3">01. Introduction</p>
            <h2
              id="about-heading"
              className="font-editorial text-[clamp(2.25rem,3.6vw,3.25rem)] leading-[1.08] font-semibold text-[#292633]"
            >
              {PROFILE_COPY.aboutHeading}
            </h2>

            <div className="mt-8 p-7 rounded-2xl bg-[#FFF8ED] border border-[#EDE2CF]">
              <p className="text-xs text-[#8C7040] font-medium mb-3">Design Philosophy</p>
              <blockquote className="font-editorial italic text-2xl leading-[1.35] text-[#292633]">
                &ldquo;{PROFILE_COPY.designPhilosophy}&rdquo;
              </blockquote>
            </div>
          </div>

          {/* Narrative Right Column */}
          <div className="lg:col-span-7 reveal-section">
            <p className="font-editorial text-2xl md:text-[28px] leading-[1.32] text-[#292633] font-medium">
              {PROFILE_COPY.aboutLead}
            </p>

            <div className="mt-7 space-y-5 text-[15px] md:text-base leading-[1.82] text-[#5A5568] max-w-[66ch]">
              {PROFILE_COPY.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Clean unboxed editorial list of core interests */}
            <div className="mt-10 pt-8 border-t border-[#E9E2F2]">
              <p className="text-xs text-[#8C7040] font-medium mb-4">Areas of Curiosity</p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 text-sm md:text-[15px] text-[#292633]">
                {ABOUT_INTERESTS.map((interest, idx) => (
                  <span key={interest} className="inline-flex items-center gap-4">
                    <span>{interest}</span>
                    {idx < ABOUT_INTERESTS.length - 1 && (
                      <span aria-hidden="true" className="text-[#D6C19A]">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
