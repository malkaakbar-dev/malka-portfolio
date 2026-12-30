import {ArrowDownRight, ArrowUpRight} from 'lucide-react';
import {HERO_PORTRAIT, PROFILE_COPY} from '../data/portfolioData';
import {SafeImage} from './SafeImage';

interface HeroSectionProps {
  onExploreWork: () => void;
  onContact: () => void;
}

const MARQUEE_PHRASES = [
  'Artificial Intelligence',
  'Web Development',
  'Legal Studies',
  'Editorial Design',
  'Digital Innovation',
  'University of the Punjab',
];

export function HeroSection({onExploreWork, onContact}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden animated-aura-bg pt-10 md:pt-14 lg:pt-16 pb-0"
    >
      {/* Subtle floating lavender & warm gold decorative aura shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#E6DDF5]/55 blur-3xl animate-drift-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-28 w-[380px] h-[380px] rounded-full bg-[#FFF8ED]/80 blur-3xl animate-drift-reverse"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute bottom-28 left-[46%] w-20 h-20 rounded-full border border-[#D6C19A]/45 animate-float-subtle"
      />

      <div className="relative mx-auto max-w-[1280px] px-6 md:px-10">
        {/* Balanced 2-Column Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch pb-14 md:pb-20">
          {/* Left Column: Typography & Actions */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="hero-reveal text-sm text-[#8C7040] font-medium tracking-wide mb-5">
              Portfolio <span aria-hidden="true" className="mx-2 text-[#D6C19A]">·</span> Lahore, Pakistan
            </p>

            <h1 className="hero-reveal font-editorial text-[clamp(2.85rem,5.4vw,4.9rem)] leading-[1.03] tracking-[-0.02em] font-semibold text-[#292633]">
              Hello, I&apos;m{' '}
              <span className="italic font-medium text-[#3C354D]">Malka Akbar</span>
            </h1>

            <p className="hero-reveal mt-5 text-base md:text-lg font-medium text-[#5A5568] leading-relaxed">
              {PROFILE_COPY.heroSubtitle}
            </p>

            <div className="hero-reveal my-7 h-px w-20 bg-[#D6C19A]" aria-hidden="true" />

            <p className="hero-reveal max-w-[56ch] text-[15px] md:text-base leading-[1.78] text-[#5A5568]">
              {PROFILE_COPY.heroIntro}
            </p>

            <div className="hero-reveal mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreWork}
                className="btn-luxe inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#292633] text-white text-sm font-medium hover:bg-[#3A3548] cursor-pointer whitespace-nowrap shrink-0"
              >
                Explore My Work
                <ArrowDownRight className="w-4 h-4 text-[#D6C19A]" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onContact}
                className="btn-luxe inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/80 text-[#292633] border border-[#D9CEE9] text-sm font-medium hover:bg-[#F1ECFA] cursor-pointer whitespace-nowrap shrink-0"
              >
                Contact Me
                <ArrowUpRight className="w-4 h-4 text-[#8C7040]" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Column: Realistic Editorial Portrait */}
          <div className="lg:col-span-5 flex items-stretch">
            <div
              data-parallax="hero-portrait"
              className="hero-portrait-frame relative w-full min-h-[420px] sm:min-h-[480px] lg:min-h-[540px] max-w-[460px] mx-auto lg:max-w-none rounded-[28px] p-3 bg-white/75 backdrop-blur-sm border border-[#E9E2F2] shadow-[0_32px_70px_-38px_rgba(41,38,51,0.28)]"
            >
              <div className="relative w-full h-full rounded-[20px] overflow-hidden">
                <SafeImage
                  src={HERO_PORTRAIT.src}
                  alt={HERO_PORTRAIT.alt}
                  fallbackTitle="Malka Akbar"
                  priority
                  className="object-cover object-top"
                />
                {/* Subtle bottom scrim only for delicate photographic grounding */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#292633]/40 via-[#292633]/10 to-transparent"
                />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                  <div>
                    <p className="font-editorial text-xl leading-none font-medium">
                      {PROFILE_COPY.name}
                    </p>
                    <p className="text-xs text-white/90 mt-1.5">
                      Law (LLB) · University of the Punjab
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Key Focus Strip Below the Split */}
        <div className="hero-reveal border-t border-[#E6DDF5] py-6 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          <div>
            <p className="text-xs text-[#8C7040] font-medium">Academic Track</p>
            <p className="text-sm font-medium text-[#292633] mt-1">Law (LLB)</p>
          </div>
          <div>
            <p className="text-xs text-[#8C7040] font-medium">Institution</p>
            <p className="text-sm font-medium text-[#292633] mt-1">University of the Punjab</p>
          </div>
          <div>
            <p className="text-xs text-[#8C7040] font-medium">Technical Focus</p>
            <p className="text-sm font-medium text-[#292633] mt-1">AI &amp; Web Development</p>
          </div>
          <div>
            <p className="text-xs text-[#8C7040] font-medium">Design Approach</p>
            <p className="text-sm font-medium text-[#292633] mt-1">Minimal, Accessible, Human</p>
          </div>
        </div>
      </div>

      {/* Subtle Editorial Marquee Ribbon */}
      <div
        aria-hidden="true"
        className="w-full overflow-hidden border-y border-[#E6DDF5] bg-[#F1ECFA]/65 py-3.5"
      >
        <div className="animate-marquee flex items-center gap-10">
          {[...MARQUEE_PHRASES, ...MARQUEE_PHRASES].map((phrase, idx) => (
            <span
              key={`${phrase}-${idx}`}
              className="inline-flex items-center gap-10 text-sm font-editorial italic text-[#5A5568] whitespace-nowrap"
            >
              <span>{phrase}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#D6C19A]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
