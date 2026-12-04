import {useState} from 'react';
import {ArrowUpRight, FolderOpen} from 'lucide-react';
import {ACCENT_HEX, ProjectItem} from '../data/portfolioData';

interface ProjectCardProps {
  project: ProjectItem;
  onOpenDetails: (project: ProjectItem) => void;
}

export function isValidExternalUrl(url: string): boolean {
  const trimmed = url.trim();
  return /^https?:\/\//i.test(trimmed);
}

export function ProjectCard({project, onOpenDetails}: ProjectCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const hasLiveUrl = isValidExternalUrl(project.websiteUrl);
  const accentBg = ACCENT_HEX[project.accent];

  const cardContent = (
    <>
      {/* Editorial Thumbnail Frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFECE6] border-b border-[#171717]/15">
        {!imageFailed ? (
          <img
            src={project.thumbnail}
            alt={project.thumbnailAlt}
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div
            className="w-full h-full flex flex-col items-center justify-center p-6 text-center"
            style={{backgroundColor: `${accentBg}33`}}
          >
            <FolderOpen className="w-8 h-8 text-[#171717]/70 mb-2" />
            <span className="font-display text-2xl font-bold tracking-wide text-[#171717]">
              {project.name}
            </span>
          </div>
        )}

        {/* Top-left editorial index marker */}
        <div
          className="absolute top-4 left-4 px-2.5 py-1 border border-[#171717] text-[11px] font-bold tracking-[0.12em] text-[#171717]"
          style={{backgroundColor: accentBg}}
        >
          PROJECT {project.index}
        </div>
      </div>

      {/* Content Block */}
      <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-6">
        <div>
          {/* Unboxed metadata line */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-[#666666] mb-2.5">
            <span className="uppercase tracking-[0.12em] text-[#171717] font-semibold">
              {project.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{hasLiveUrl ? 'Live Website' : project.statusLabel || 'Coming Soon'}</span>
          </div>

          <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#171717] leading-[1.02] mb-3 group-hover:underline decoration-2 underline-offset-4">
            {project.name}
          </h3>

          <p className="text-sm sm:text-[15px] leading-relaxed text-[#444444]">
            {project.description}
          </p>
        </div>

        <div className="pt-4 border-t border-[#171717]/10 flex flex-col gap-4">
          {/* Technologies as unboxed typographic text */}
          {project.technologies && project.technologies.length > 0 && (
            <p className="text-xs text-[#666666] leading-relaxed">
              <span className="font-semibold text-[#171717] mr-1.5">Stack:</span>
              {project.technologies.join(' · ')}
            </p>
          )}

          {/* Primary Action Row */}
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-[0.14em] uppercase border border-[#171717] bg-[#F8F7F3] text-[#171717] group-hover:bg-[#171717] group-hover:text-[#F8F7F3] transition-colors duration-150 whitespace-nowrap shrink-0">
              {hasLiveUrl ? 'VIEW PROJECT' : 'VIEW DETAILS'}
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>

            {!hasLiveUrl && (
              <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#666666]">
                COMING SOON
              </span>
            )}
          </div>
        </div>
      </div>
    </>
  );

  const sharedClasses =
    'group flex flex-col h-full bg-white border border-[#171717]/15 hover:border-[#171717] transition-all duration-200 hover:-translate-y-0.5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717]';

  if (hasLiveUrl) {
    return (
      <a
        href={project.websiteUrl.trim()}
        target="_blank"
        rel="noopener noreferrer"
        className={sharedClasses}
        aria-label={`Open ${project.name} in a new tab`}
      >
        {cardContent}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onOpenDetails(project)}
      className={`${sharedClasses} w-full cursor-pointer`}
      aria-label={`View details for ${project.name}`}
    >
      {cardContent}
    </button>
  );
}
