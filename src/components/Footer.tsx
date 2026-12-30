import {Github, Linkedin, Mail} from 'lucide-react';
import {PROFILE_COPY} from '../data/portfolioData';
import type {SocialLinks} from '../types';

interface FooterProps {
  socials: SocialLinks;
  onConfigureSocials: () => void;
  onNavigate: (id: string) => void;
}

export function Footer({socials, onConfigureSocials, onNavigate}: FooterProps) {
  const hasLinkedin = socials.linkedinUrl.trim().length > 0;
  const hasGithub = socials.githubUrl.trim().length > 0;
  const hasEmail = socials.email.trim().length > 0;

  return (
    <footer className="bg-white border-t border-[#EAE2F3]">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-editorial text-xl font-semibold text-[#292633] cursor-pointer"
          >
            {PROFILE_COPY.name}
          </button>
          <p className="text-sm text-[#5A5568] mt-1">
            Designed with creativity by Malka Akbar.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {hasLinkedin ? (
            <a
              href={socials.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="w-10 h-10 rounded-full bg-[#F1ECFA] flex items-center justify-center text-[#292633] hover:bg-[#E6DDF5] transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          ) : (
            <button
              type="button"
              onClick={onConfigureSocials}
              aria-label="Configure LinkedIn profile URL"
              className="w-10 h-10 rounded-full bg-[#F1ECFA] flex items-center justify-center text-[#292633] hover:bg-[#E6DDF5] transition-colors cursor-pointer"
            >
              <Linkedin className="w-4 h-4" />
            </button>
          )}

          {hasGithub ? (
            <a
              href={socials.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="w-10 h-10 rounded-full bg-[#F1ECFA] flex items-center justify-center text-[#292633] hover:bg-[#E6DDF5] transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
          ) : (
            <button
              type="button"
              onClick={onConfigureSocials}
              aria-label="Configure GitHub profile URL"
              className="w-10 h-10 rounded-full bg-[#F1ECFA] flex items-center justify-center text-[#292633] hover:bg-[#E6DDF5] transition-colors cursor-pointer"
            >
              <Github className="w-4 h-4" />
            </button>
          )}

          {hasEmail ? (
            <a
              href={`mailto:${socials.email}`}
              aria-label="Send email"
              className="w-10 h-10 rounded-full bg-[#F1ECFA] flex items-center justify-center text-[#292633] hover:bg-[#E6DDF5] transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          ) : (
            <button
              type="button"
              onClick={onConfigureSocials}
              aria-label="Configure email address"
              className="w-10 h-10 rounded-full bg-[#F1ECFA] flex items-center justify-center text-[#292633] hover:bg-[#E6DDF5] transition-colors cursor-pointer"
            >
              <Mail className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
