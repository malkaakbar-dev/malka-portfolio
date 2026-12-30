import {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {PROFILE_COPY} from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  {id: 'home', label: 'Home'},
  {id: 'about', label: 'About'},
  {id: 'skills', label: 'Skills'},
  {id: 'projects', label: 'Projects'},
  {id: 'education', label: 'Education'},
];

export function Navbar({activeSection, onNavigate}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
        scrolled
          ? 'glass-surface border-b border-[#E9E2F2] shadow-[0_10px_30px_-24px_rgba(41,38,51,0.22)]'
          : 'bg-white/85 backdrop-blur-md border-b border-transparent'
      }`}
    >
      {/* Subtle gold scroll progress indicator */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-transparent origin-left will-change-transform"
        style={{
          background: 'linear-gradient(90deg, #E6DDF5 0%, #D6C19A 60%, #8C7040 100%)',
          transform: `scaleX(${progress})`,
        }}
      />

      <div className="mx-auto max-w-[1280px] px-6 md:px-10 h-16 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="inline-flex items-center gap-2.5 text-[#292633] whitespace-nowrap shrink-0 group"
          aria-label="Malka Akbar Home"
        >
          <span className="w-8 h-8 rounded-lg bg-[#F1ECFA] border border-[#D6C19A]/50 flex items-center justify-center font-editorial text-sm font-semibold text-[#292633] transition-colors group-hover:bg-[#E6DDF5]">
            {PROFILE_COPY.monogram}
          </span>
          <span className="font-editorial text-xl font-semibold tracking-tight">
            {PROFILE_COPY.name}
          </span>
        </a>

        {/* Zone 2: 5 Single-Line Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                data-active={isActive ? 'true' : 'false'}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`nav-link-underline text-sm whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-[#292633] font-medium'
                    : 'text-[#5A5568] hover:text-[#292633]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action */}
        <div className="hidden md:flex items-center shrink-0">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contact');
            }}
            className="btn-luxe px-5 py-2.5 rounded-full bg-[#292633] text-white text-sm font-medium whitespace-nowrap shrink-0 hover:bg-[#3A3548]"
          >
            Contact
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden w-11 h-11 rounded-full flex items-center justify-center text-[#292633] hover:bg-[#F1ECFA] transition-colors shrink-0"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <div
        id="mobile-navigation"
        className={`md:hidden overflow-hidden transition-all duration-300 ease-out border-b border-[#E9E2F2] bg-white/95 backdrop-blur-xl ${
          mobileOpen ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0 border-b-0'
        }`}
      >
        <nav aria-label="Mobile Navigation" className="px-6 py-5 flex flex-col gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`py-3 px-3 rounded-xl text-base transition-colors ${
                  isActive
                    ? 'bg-[#F1ECFA] text-[#292633] font-medium'
                    : 'text-[#5A5568] hover:bg-[#FFF8ED] hover:text-[#292633]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contact');
            }}
            className="mt-3 py-3 px-5 rounded-full bg-[#292633] text-white text-center text-sm font-medium hover:bg-[#3A3548] transition-colors"
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
