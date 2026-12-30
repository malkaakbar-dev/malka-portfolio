import {useEffect, useRef, useState} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {
  DEFAULT_SOCIALS,
  INITIAL_ACHIEVEMENTS,
  PROFILE_COPY,
} from './data/portfolioData';
import type {AchievementItem, PortfolioState, SocialLinks} from './types';
import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {AboutSection} from './components/AboutSection';
import {SkillsSection} from './components/SkillsSection';
import {ProjectsSection} from './components/ProjectsSection';
import {EducationSection} from './components/EducationSection';
import {ExperienceSection} from './components/ExperienceSection';
import {SocialAndContactSection} from './components/SocialAndContactSection';
import {Footer} from './components/Footer';
import {CustomCursor} from './components/CustomCursor';
import {EditPortfolioDrawer, type DrawerTab} from './components/EditPortfolioDrawer';

gsap.registerPlugin(ScrollTrigger);

const STORAGE_KEY = 'malka_akbar_portfolio_v1';

const DEFAULT_STATE: PortfolioState = {
  socials: DEFAULT_SOCIALS,
  projectLinks: {},
  achievements: INITIAL_ACHIEVEMENTS,
};

function loadInitialState(): PortfolioState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PortfolioState>;
    return {
      socials: {
        linkedinUrl: parsed.socials?.linkedinUrl ?? DEFAULT_SOCIALS.linkedinUrl,
        githubUrl: parsed.socials?.githubUrl ?? DEFAULT_SOCIALS.githubUrl,
        email: parsed.socials?.email ?? DEFAULT_SOCIALS.email,
      },
      projectLinks: parsed.projectLinks ?? {},
      achievements: Array.isArray(parsed.achievements)
        ? parsed.achievements
        : INITIAL_ACHIEVEMENTS,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export default function App() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [state, setState] = useState<PortfolioState>(loadInitialState);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [introState, setIntroState] = useState<'visible' | 'fading' | 'done'>('visible');

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<DrawerTab>('socials');
  const [drawerProjectId, setDrawerProjectId] = useState<string | undefined>(undefined);

  // Sync editable portfolio state to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted contexts
    }
  }, [state]);

  // Dynamic canonical URL & OpenGraph URL resolution
  useEffect(() => {
    const canonicalUrl = window.location.origin + window.location.pathname;
    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = canonicalUrl;
  }, []);

  // Active section scrollspy
  useEffect(() => {
    const ids = ['home', 'about', 'skills', 'projects', 'education', 'experience', 'contact'];
    const handleScroll = () => {
      const marker = window.scrollY + 180;
      let current = 'home';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker) {
          current = id;
        }
      }
      setActiveSection(current === 'experience' ? 'education' : current);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth GSAP & ScrollTrigger choreography
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setIntroState('done');
      return;
    }

    const fadeTimer = window.setTimeout(() => setIntroState('fading'), 380);
    const doneTimer = window.setTimeout(() => setIntroState('done'), 900);

    const ctx = gsap.context(() => {
      // Hero staggered text & portrait entrance
      gsap.from('.hero-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.78,
        stagger: 0.08,
        delay: 0.25,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.hero-portrait-frame', {
        y: 26,
        scale: 0.97,
        opacity: 0,
        duration: 0.95,
        delay: 0.35,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Subtle parallax on hero portrait
      const portraitEl = document.querySelector('[data-parallax="hero-portrait"]');
      if (portraitEl) {
        gsap.to(portraitEl, {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: '#home',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }

      // Section reveals
      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((sectionEl) => {
        gsap.from(sectionEl, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // Staggered cards reveal
      gsap.utils.toArray<HTMLElement>('.reveal-card').forEach((cardEl, idx) => {
        gsap.from(cardEl, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          delay: (idx % 3) * 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: cardEl,
            start: 'top 90%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
      ctx.revert();
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  const openDrawer = (tab: DrawerTab, projectId?: string) => {
    setDrawerTab(tab);
    setDrawerProjectId(projectId);
    setDrawerOpen(true);
  };

  const handleSaveSocials = (socials: SocialLinks) => {
    setState((prev) => ({...prev, socials}));
  };

  const handleSaveProjectLink = (projectId: string, liveDemoUrl: string, githubUrl: string) => {
    setState((prev) => ({
      ...prev,
      projectLinks: {
        ...prev.projectLinks,
        [projectId]: {liveDemoUrl, githubUrl},
      },
    }));
  };

  const handleAddAchievement = (item: Omit<AchievementItem, 'id'>) => {
    const newItem: AchievementItem = {
      ...item,
      id: `entry-${Date.now()}`,
    };
    setState((prev) => ({
      ...prev,
      achievements: [newItem, ...prev.achievements],
    }));
  };

  const handleRemoveAchievement = (id: string) => {
    setState((prev) => ({
      ...prev,
      achievements: prev.achievements.filter((a) => a.id !== id),
    }));
  };

  const handleResetDefaults = () => {
    setState(DEFAULT_STATE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
  };

  return (
    <div ref={rootRef} className="min-h-screen bg-white text-[#292633]">
      {/* Refined Page-Loading Reveal Curtain */}
      {introState !== 'done' && (
        <div
          aria-hidden="true"
          className={`fixed inset-0 z-50 flex items-center justify-center bg-[#FFF8ED] transition-opacity duration-500 ease-out pointer-events-none ${
            introState === 'fading' ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <div className="text-center animate-float-subtle">
            <span className="inline-flex w-14 h-14 rounded-2xl bg-[#F1ECFA] border border-[#D6C19A]/70 items-center justify-center font-editorial text-2xl font-semibold text-[#292633]">
              {PROFILE_COPY.monogram}
            </span>
            <p className="font-editorial text-lg text-[#5A5568] mt-3">{PROFILE_COPY.name}</p>
          </div>
        </div>
      )}

      <CustomCursor />

      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      <main>
        <HeroSection
          onExploreWork={() => scrollToSection('projects')}
          onContact={() => scrollToSection('contact')}
        />

        <AboutSection />

        <SkillsSection />

        <ProjectsSection
          projectLinks={state.projectLinks}
          onConfigureProjectLinks={(projectId) => openDrawer('projects', projectId)}
        />

        <EducationSection />

        <ExperienceSection
          achievements={state.achievements}
          onOpenAddModal={() => openDrawer('achievement')}
          onRemoveAchievement={handleRemoveAchievement}
        />

        <SocialAndContactSection
          socials={state.socials}
          onConfigureSocials={() => openDrawer('socials')}
        />
      </main>

      <Footer
        socials={state.socials}
        onConfigureSocials={() => openDrawer('socials')}
        onNavigate={scrollToSection}
      />

      <EditPortfolioDrawer
        isOpen={drawerOpen}
        initialTab={drawerTab}
        initialProjectId={drawerProjectId}
        socials={state.socials}
        projectLinks={state.projectLinks}
        onClose={() => setDrawerOpen(false)}
        onSaveSocials={handleSaveSocials}
        onSaveProjectLink={handleSaveProjectLink}
        onAddAchievement={handleAddAchievement}
        onResetDefaults={handleResetDefaults}
      />
    </div>
  );
}
