import { ExternalLink, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { DEFAULT_PROJECTS } from '../data/studioData';
import type { PortfolioProject, ProjectCategory } from '../types/studio';
import { SafeImage } from './SafeImage';

const FILTER_OPTIONS: ('All' | ProjectCategory)[] = [
  'All',
  'Web Apps',
  'Branding',
  'Ecosystem',
];

export function PortfolioSection() {
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const filteredProjects =
    activeFilter === 'All'
      ? DEFAULT_PROJECTS
      : DEFAULT_PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section
      id="portfolio"
      className="gsap-reveal py-24 lg:py-28 border-b border-[#111215]/10 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C62828] mb-3">
              Selected Work
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em] leading-[1.12] text-[#111215] text-balance">
              Shipped projects &amp; case studies
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F4F5F7] rounded-lg self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setActiveFilter(option)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  activeFilter === option
                    ? 'bg-white text-[#111215] shadow-xs'
                    : 'text-[#60646C] hover:text-[#111215]'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group rounded-xl border border-[#111215]/12 bg-[#F8F9FA] overflow-hidden flex flex-col hover:border-[#C62828] transition-colors"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="relative aspect-[16/10] w-full overflow-hidden bg-[#111215] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C62828]"
              >
                <SafeImage
                  src={project.imageUrl}
                  alt={`${project.title} — ${project.subtitle}`}
                  fallbackTitle={project.title}
                  className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${
                    project.imageUrl.includes('favicon_fc3f19f7') ||
                    project.imageUrl.includes('WhatsApp_Image_2026-12-14_at_13.36.46_131ce4d8')
                      ? 'object-contain bg-white p-6'
                      : 'object-cover'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-2 text-xs text-white/80 mb-1">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.subtitle}</span>
                  </div>
                  <h3 className="font-display font-bold text-2xl text-white tracking-tight">
                    {project.title}
                  </h3>
                </div>
              </button>

              <div className="p-6 bg-white flex-1 flex flex-col justify-between gap-4">
                <p className="text-sm text-[#4B5058] leading-relaxed">
                  {project.summary}
                </p>
                <div className="flex items-center justify-between gap-4 pt-3 border-t border-[#111215]/10">
                  <div className="text-xs text-[#60646C] truncate">
                    {project.deliverables.join(' · ')}
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-semibold text-[#111215] hover:text-[#C62828] cursor-pointer whitespace-nowrap"
                    >
                      Case Details
                    </button>
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#C62828] hover:underline whitespace-nowrap"
                      >
                        <span>Visit Live</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#C62828] hover:underline whitespace-nowrap"
                      >
                        <span>Request Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Lightbox Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-w-3xl w-full bg-white rounded-xl overflow-hidden border border-[#111215]/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-[#111215]">
              <SafeImage
                src={selectedProject.imageUrl}
                alt={selectedProject.title}
                fallbackTitle={selectedProject.title}
                className={`w-full h-full ${
                  selectedProject.imageUrl.includes('favicon_fc3f19f7') ||
                  selectedProject.imageUrl.includes(
                    'WhatsApp_Image_2026-12-14_at_13.36.46_131ce4d8'
                  )
                    ? 'object-contain bg-white p-8'
                    : 'object-cover'
                }`}
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study modal"
                className="absolute top-4 right-4 w-10 h-10 rounded-lg bg-black/80 text-white flex items-center justify-center hover:bg-[#C62828] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs text-[#60646C] mb-2">
                <span>{selectedProject.category}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.subtitle}</span>
              </div>
              <h3
                id="lightbox-title"
                className="font-display font-bold text-2xl text-[#111215] mb-3"
              >
                {selectedProject.title}
              </h3>
              <p className="text-sm sm:text-base text-[#4B5058] leading-relaxed mb-5">
                {selectedProject.summary}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#111215]/10">
                <p className="text-xs text-[#60646C]">
                  Deliverables: {selectedProject.deliverables.join(' · ')}
                </p>
                {selectedProject.liveUrl ? (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#C62828] text-white text-sm font-semibold hover:bg-[#A31C1C] transition-colors"
                  >
                    <span>Open Live Deployment</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                ) : (
                  <a
                    href="#contact"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#C62828] text-white text-sm font-semibold hover:bg-[#A31C1C] transition-colors"
                  >
                    <span>Request Live Walkthrough</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
