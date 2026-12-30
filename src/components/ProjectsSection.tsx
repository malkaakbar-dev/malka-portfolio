import {useState} from 'react';
import {ArrowUpRight, ExternalLink, Github, PencilLine} from 'lucide-react';
import {INITIAL_PROJECTS, PROJECT_CATEGORIES} from '../data/portfolioData';
import type {ProjectCategory, ProjectItem} from '../types';
import {SafeImage} from './SafeImage';
import {ProjectLightbox} from './ProjectLightbox';

interface ProjectsSectionProps {
  projectLinks: Record<string, {liveDemoUrl: string; githubUrl: string}>;
  onConfigureProjectLinks: (projectId: string) => void;
}

export function ProjectsSection({
  projectLinks,
  onConfigureProjectLinks,
}: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    activeCategory === 'All'
      ? INITIAL_PROJECTS
      : INITIAL_PROJECTS.filter((project) => project.category === activeCategory);

  const resolveLinks = (project: ProjectItem) => {
    const overrides = projectLinks[project.id];
    return {
      liveDemoUrl: overrides?.liveDemoUrl ?? project.liveDemoUrl,
      githubUrl: overrides?.githubUrl ?? project.githubUrl,
    };
  };

  return (
    <section
      id="projects"
      className="relative py-24 md:py-28 bg-white"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="reveal-section flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm text-[#8C7040] font-medium mb-3">03. Selected Work</p>
            <h2
              id="projects-heading"
              className="font-editorial text-[clamp(2.25rem,3.6vw,3.25rem)] leading-[1.08] font-semibold text-[#292633]"
            >
              My Creative Work
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onConfigureProjectLinks(INITIAL_PROJECTS[0].id)}
            className="self-start lg:self-auto inline-flex items-center gap-2 text-sm text-[#5A5568] hover:text-[#292633] transition-colors cursor-pointer whitespace-nowrap"
          >
            <PencilLine className="w-4 h-4 text-[#8C7040]" aria-hidden="true" />
            Update project URLs
          </button>
        </div>

        {/* Interactive Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="reveal-section mb-12 flex items-center gap-2 overflow-x-auto pb-2"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#292633] text-white'
                    : 'bg-[#F1ECFA]/80 text-[#5A5568] hover:bg-[#E6DDF5] hover:text-[#292633]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-7">
          {visibleProjects.map((project, idx) => {
            const {liveDemoUrl, githubUrl} = resolveLinks(project);
            const hasDemo = liveDemoUrl.trim().length > 0;
            const hasGithub = githubUrl.trim().length > 0;
            const isFeatured = activeCategory === 'All' && idx === 0;
            const colSpan =
              activeCategory === 'All'
                ? isFeatured
                  ? 'lg:col-span-7'
                  : idx === 1
                    ? 'lg:col-span-5'
                    : 'lg:col-span-4'
                : 'lg:col-span-6';

            return (
              <article
                key={project.id}
                className={`${colSpan} editorial-card group rounded-[24px] bg-white border border-[#EAE2F3] overflow-hidden flex flex-col justify-between`}
              >
                <div>
                  {/* Image Container with Smooth Zoom Hover */}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`View details for ${project.title}`}
                    className={`block w-full overflow-hidden text-left cursor-pointer ${
                      isFeatured ? 'aspect-[16/10]' : 'aspect-[4/3]'
                    }`}
                  >
                    <SafeImage
                      src={project.image}
                      alt={project.imageAlt}
                      fallbackTitle={project.title}
                      className="transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                    />
                  </button>

                  {/* Card Copy — Unboxed Quiet Metadata */}
                  <div className="p-6 md:p-7">
                    <div className="flex items-center justify-between gap-3 text-xs text-[#8C7040] mb-2.5">
                      <span>
                        <span className="tabular-nums">{project.index}</span>
                        <span aria-hidden="true" className="mx-2 text-[#D6C19A]">
                          ·
                        </span>
                        <span>{project.category}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        aria-label={`Open ${project.title} overview`}
                        className="text-[#5A5568] group-hover:text-[#292633] transition-colors cursor-pointer"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>

                    <h3 className="font-editorial text-2xl md:text-[26px] leading-tight font-semibold text-[#292633]">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-left hover:text-[#3E3552] transition-colors cursor-pointer"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="mt-3 text-sm leading-[1.7] text-[#5A5568]">
                      {project.shortDescription}
                    </p>

                    <p className="mt-4 text-xs text-[#5A5568]">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="px-6 md:px-7 pb-6 md:pb-7 pt-4 border-t border-[#F4EFFA] flex items-center gap-3">
                  {hasDemo ? (
                    <a
                      href={liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-luxe inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#292633] text-white text-xs font-medium hover:bg-[#3A3548] whitespace-nowrap"
                    >
                      Live Demo
                      <ExternalLink className="w-3.5 h-3.5 text-[#D6C19A]" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onConfigureProjectLinks(project.id)}
                      className="btn-luxe inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#292633] text-white text-xs font-medium hover:bg-[#3A3548] cursor-pointer whitespace-nowrap"
                    >
                      Live Demo
                      <ExternalLink className="w-3.5 h-3.5 text-[#D6C19A]" aria-hidden="true" />
                    </button>
                  )}

                  {hasGithub ? (
                    <a
                      href={githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-luxe inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F1ECFA] text-[#292633] text-xs font-medium hover:bg-[#E6DDF5] whitespace-nowrap"
                    >
                      GitHub
                      <Github className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onConfigureProjectLinks(project.id)}
                      className="btn-luxe inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F1ECFA] text-[#292633] text-xs font-medium hover:bg-[#E6DDF5] cursor-pointer whitespace-nowrap"
                    >
                      GitHub
                      <Github className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}

                  {!hasDemo && !hasGithub && (
                    <span className="ml-auto text-[11px] text-[#8C7040] whitespace-nowrap hidden sm:inline">
                      Editable link
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-8 text-xs text-[#5A5568] leading-relaxed">
          Project previews above represent curated showcase concepts across each focus category.
          Select &ldquo;Update project URLs&rdquo; to attach live demo and repository links at any
          time.
        </p>
      </div>

      <ProjectLightbox
        project={selectedProject}
        liveDemoUrl={selectedProject ? resolveLinks(selectedProject).liveDemoUrl : ''}
        githubUrl={selectedProject ? resolveLinks(selectedProject).githubUrl : ''}
        onClose={() => setSelectedProject(null)}
        onConfigureLinks={onConfigureProjectLinks}
      />
    </section>
  );
}
