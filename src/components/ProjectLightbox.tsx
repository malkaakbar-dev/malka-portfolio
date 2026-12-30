import {useEffect} from 'react';
import {ExternalLink, Github, PencilLine, X} from 'lucide-react';
import type {ProjectItem} from '../types';
import {SafeImage} from './SafeImage';

interface ProjectLightboxProps {
  project: ProjectItem | null;
  liveDemoUrl: string;
  githubUrl: string;
  onClose: () => void;
  onConfigureLinks: (projectId: string) => void;
}

export function ProjectLightbox({
  project,
  liveDemoUrl,
  githubUrl,
  onClose,
  onConfigureLinks,
}: ProjectLightboxProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasDemo = liveDemoUrl.trim().length > 0;
  const hasGithub = githubUrl.trim().length > 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-[#292633]/55 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-[28px] bg-white border border-[#E9E2F2] shadow-[0_36px_90px_-30px_rgba(41,38,51,0.4)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 text-[#292633] border border-[#E9E2F2] flex items-center justify-center hover:bg-[#F1ECFA] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="aspect-[16/9] w-full overflow-hidden bg-[#F1ECFA]">
          <SafeImage
            src={project.image}
            alt={project.imageAlt}
            fallbackTitle={project.title}
            priority
          />
        </div>

        <div className="p-6 sm:p-8 md:p-10">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#8C7040] font-medium mb-3">
            <span className="tabular-nums">{project.index}</span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            {project.isConceptPlaceholder && !hasDemo && !hasGithub && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#5A5568]">Editable Showcase Concept</span>
              </>
            )}
          </div>

          <h3
            id="lightbox-project-title"
            className="font-editorial text-3xl md:text-4xl font-semibold text-[#292633] leading-tight"
          >
            {project.title}
          </h3>

          <p className="mt-4 text-[15px] md:text-base leading-[1.78] text-[#5A5568]">
            {project.shortDescription}
          </p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-[#E9E2F2]">
            <div>
              <p className="text-xs text-[#8C7040] font-medium mb-2.5">Design Philosophy</p>
              <p className="text-sm leading-[1.75] text-[#292633]">{project.philosophyNote}</p>
            </div>

            <div>
              <p className="text-xs text-[#8C7040] font-medium mb-2.5">Key Highlights</p>
              <ul className="space-y-2 text-sm leading-relaxed text-[#5A5568]">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-[#D6C19A] shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#E9E2F2] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="text-xs text-[#5A5568]">
              <span className="text-[#8C7040] font-medium mr-2">Technologies:</span>
              {project.technologies.join(' · ')}
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {hasDemo ? (
                <a
                  href={liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-luxe inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#292633] text-white text-sm font-medium hover:bg-[#3A3548] whitespace-nowrap"
                >
                  Live Demo
                  <ExternalLink className="w-3.5 h-3.5 text-[#D6C19A]" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onConfigureLinks(project.id);
                  }}
                  className="btn-luxe inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#292633] text-white text-sm font-medium hover:bg-[#3A3548] cursor-pointer whitespace-nowrap"
                >
                  Add Live Demo URL
                  <PencilLine className="w-3.5 h-3.5 text-[#D6C19A]" aria-hidden="true" />
                </button>
              )}

              {hasGithub ? (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-luxe inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F1ECFA] text-[#292633] text-sm font-medium hover:bg-[#E6DDF5] whitespace-nowrap"
                >
                  GitHub
                  <Github className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onConfigureLinks(project.id);
                  }}
                  className="btn-luxe inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F1ECFA] text-[#292633] text-sm font-medium hover:bg-[#E6DDF5] cursor-pointer whitespace-nowrap"
                >
                  Add GitHub URL
                  <Github className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
