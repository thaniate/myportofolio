import {useEffect} from 'react';
import {ArrowUpRight, X} from 'lucide-react';
import {ACCENT_HEX, ProjectItem} from '../data/portfolioData';
import {isValidExternalUrl} from './ProjectCard';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({project, onClose}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const hasLiveUrl = isValidExternalUrl(project.websiteUrl);
  const accentColor = ACCENT_HEX[project.accent];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#171717]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[#F8F7F3] border border-[#171717] overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar inside modal */}
        <div
          className="flex items-center justify-between px-6 py-3.5 border-b border-[#171717]"
          style={{backgroundColor: accentColor}}
        >
          <span className="text-xs font-bold tracking-[0.14em] uppercase text-[#171717]">
            PROJECT {project.index} · {project.category}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="w-9 h-9 flex items-center justify-center bg-[#F8F7F3] border border-[#171717] text-[#171717] hover:bg-[#171717] hover:text-[#F8F7F3] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Image preview */}
        <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#171717]/15 bg-[#EFECE6]">
          <img
            src={project.thumbnail}
            alt={project.thumbnailAlt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-5">
          <div>
            <h3
              id="project-modal-title"
              className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#171717] leading-none mb-3"
            >
              {project.name}
            </h3>
            <p className="text-base text-[#171717] leading-relaxed">
              {project.description}
            </p>
          </div>

          <p className="text-sm text-[#555555] leading-relaxed border-t border-[#171717]/12 pt-4">
            {project.details}
          </p>

          {project.technologies && project.technologies.length > 0 && (
            <div className="border-t border-[#171717]/12 pt-4">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#666666] mb-1.5">
                Technologies & Focus Areas
              </p>
              <p className="text-sm font-medium text-[#171717]">
                {project.technologies.join(' · ')}
              </p>
            </div>
          )}

          <div className="border-t border-[#171717]/12 pt-5 flex flex-wrap items-center justify-between gap-4">
            {hasLiveUrl ? (
              <a
                href={project.websiteUrl.trim()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase bg-[#171717] text-[#F8F7F3] hover:bg-[#333333] transition-colors"
              >
                OPEN LIVE WEBSITE
                <ArrowUpRight className="w-4 h-4" />
              </a>
            ) : (
              <div className="text-xs text-[#666666] leading-relaxed">
                <span className="font-semibold text-[#171717] uppercase tracking-[0.12em] mr-2">
                  COMING SOON
                </span>
                <span>
                  External URL not yet linked. Configure <code className="font-mono text-[#171717]">websiteUrl</code> in{' '}
                  <code className="font-mono text-[#171717]">src/data/portfolioData.ts</code> to enable direct external launch.
                </span>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold tracking-[0.14em] uppercase border border-[#171717] text-[#171717] hover:bg-[#171717] hover:text-[#F8F7F3] transition-colors cursor-pointer"
            >
              CLOSE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
