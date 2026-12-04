import {useState} from 'react';
import {ArrowUpRight, FileCheck2, FolderOpen, Globe, Leaf, Users} from 'lucide-react';
import {ACCENT_HEX, ProjectItem} from '../data/portfolioData';

interface ProjectCardProps {
  project: ProjectItem;
  onOpenDetails: (project: ProjectItem) => void;
}

export function isValidExternalUrl(url: string): boolean {
  const trimmed = url.trim();
  return /^https?:\/\//i.test(trimmed);
}

function getHostnameLabel(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

function LiveSitePreview({
  kind,
  hostname,
}: {
  kind: 'smartwaste' | 'hipmi' | 'siapumkm';
  hostname: string;
}) {
  if (kind === 'smartwaste') {
    return (
      <div className="w-full h-full bg-[#B8E986]/35 p-4 sm:p-5 flex flex-col justify-between transition-transform duration-500 ease-out group-hover:scale-[1.03]">
        {/* Browser window frame */}
        <div className="w-full h-full bg-[#F8F7F3] border border-[#171717] flex flex-col overflow-hidden shadow-[4px_4px_0px_0px_#171717]">
          {/* Browser address bar */}
          <div className="flex items-center justify-between gap-2 px-3 py-2 border-b border-[#171717] bg-white">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 border border-[#171717] bg-[#FF9C60]" />
              <span className="w-2 h-2 border border-[#171717] bg-[#B8E986]" />
              <span className="w-2 h-2 border border-[#171717] bg-[#A9D6F5]" />
            </div>
            <span className="text-[10px] font-mono text-[#171717] truncate">
              {hostname}
            </span>
          </div>

          {/* Editorial Mini-UI Showcase */}
          <div className="flex-1 p-4 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.14em] uppercase text-[#666666]">
                  ENVIRONMENTAL TECH
                </p>
                <p className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#171717] leading-none mt-1">
                  SMART WASTE
                  <br />
                  MANAGEMENT
                </p>
              </div>
              <div className="w-9 h-9 border border-[#171717] bg-[#B8E986] flex items-center justify-center shrink-0">
                <Leaf className="w-4 h-4 text-[#171717]" />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-3">
              <div className="border border-[#171717]/25 bg-white p-2">
                <span className="block w-5 h-1.5 bg-[#B8E986] mb-1.5" />
                <span className="block text-[10px] font-bold text-[#171717]">SORTING</span>
              </div>
              <div className="border border-[#171717]/25 bg-white p-2">
                <span className="block w-5 h-1.5 bg-[#A9D6F5] mb-1.5" />
                <span className="block text-[10px] font-bold text-[#171717]">TRACKING</span>
              </div>
              <div className="border border-[#171717]/25 bg-[#171717] p-2">
                <span className="block w-5 h-1.5 bg-[#B8E986] mb-1.5" />
                <span className="block text-[10px] font-bold text-[#F8F7F3]">LIVE APP</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'siapumkm') {
    return (
      <div className="w-full h-full bg-[#A9D6F5]/40 p-4 sm:p-5 flex flex-col justify-between transition-transform duration-500 ease-out group-hover:scale-[1.03]">
        {/* Browser window frame */}
        <div className="w-full h-full bg-[#F8F7F3] border border-[#171717] flex flex-col overflow-hidden shadow-[4px_4px_0px_0px_#171717]">
          {/* Browser address bar */}
          <div className="flex items-center justify-between gap-2 px-3 py-2 border-b border-[#171717] bg-white">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 border border-[#171717] bg-[#A9D6F5]" />
              <span className="w-2 h-2 border border-[#171717] bg-[#FF9C60]" />
              <span className="w-2 h-2 border border-[#171717] bg-[#B8E986]" />
            </div>
            <span className="text-[10px] font-mono text-[#171717] truncate">
              {hostname}
            </span>
          </div>

          {/* Editorial Mini-UI Showcase */}
          <div className="flex-1 p-4 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.14em] uppercase text-[#666666]">
                  MSME LICENSING PORTAL
                </p>
                <p className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#171717] leading-none mt-1">
                  SIAP-UMKM
                  <br />
                  NIB &amp; IUMK
                </p>
              </div>
              <div className="w-9 h-9 border border-[#171717] bg-[#A9D6F5] flex items-center justify-center shrink-0">
                <FileCheck2 className="w-4 h-4 text-[#171717]" />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-3">
              <div className="border border-[#171717]/25 bg-white p-2">
                <span className="block w-5 h-1.5 bg-[#A9D6F5] mb-1.5" />
                <span className="block text-[10px] font-bold text-[#171717]">PERIZINAN</span>
              </div>
              <div className="border border-[#171717]/25 bg-white p-2">
                <span className="block w-5 h-1.5 bg-[#FF9C60] mb-1.5" />
                <span className="block text-[10px] font-bold text-[#171717]">STATUS</span>
              </div>
              <div className="border border-[#171717]/25 bg-[#171717] p-2">
                <span className="block w-5 h-1.5 bg-[#A9D6F5] mb-1.5" />
                <span className="block text-[10px] font-bold text-[#F8F7F3]">LIVE APP</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#FF9C60]/30 p-4 sm:p-5 flex flex-col justify-between transition-transform duration-500 ease-out group-hover:scale-[1.03]">
      {/* Browser window frame */}
      <div className="w-full h-full bg-[#171717] border border-[#171717] flex flex-col overflow-hidden shadow-[4px_4px_0px_0px_#FF9C60]">
        {/* Browser address bar */}
        <div className="flex items-center justify-between gap-2 px-3 py-2 border-b border-[#F8F7F3]/20 bg-[#222222]">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 bg-[#FF9C60]" />
            <span className="w-2 h-2 bg-[#A9D6F5]" />
            <span className="w-2 h-2 bg-[#F5A9C8]" />
          </div>
          <span className="text-[10px] font-mono text-[#F8F7F3]/85 truncate">
            {hostname}
          </span>
        </div>

        {/* Editorial Mini-UI Showcase */}
        <div className="flex-1 p-4 flex flex-col justify-between text-[#F8F7F3]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.14em] uppercase text-[#FF9C60]">
                ENTREPRENEURSHIP HUB
              </p>
              <p className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight leading-none mt-1">
                HIPMI
                <br />
                CONNECT
              </p>
            </div>
            <div className="w-9 h-9 bg-[#FF9C60] text-[#171717] flex items-center justify-center shrink-0">
              <Users className="w-4 h-4" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-3">
            <div className="border border-[#F8F7F3]/20 bg-[#F8F7F3]/5 p-2">
              <span className="block w-5 h-1.5 bg-[#FF9C60] mb-1.5" />
              <span className="block text-[10px] font-bold">MEMBERS</span>
            </div>
            <div className="border border-[#F8F7F3]/20 bg-[#F8F7F3]/5 p-2">
              <span className="block w-5 h-1.5 bg-[#A9D6F5] mb-1.5" />
              <span className="block text-[10px] font-bold">NETWORK</span>
            </div>
            <div className="bg-[#FF9C60] text-[#171717] p-2">
              <span className="block w-5 h-1.5 bg-[#171717] mb-1.5" />
              <span className="block text-[10px] font-bold">LIVE APP</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectCard({project, onOpenDetails}: ProjectCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const hasLiveUrl = isValidExternalUrl(project.websiteUrl);
  const accentBg = ACCENT_HEX[project.accent];
  const hostname = hasLiveUrl ? getHostnameLabel(project.websiteUrl.trim()) : '';

  const cardContent = (
    <>
      {/* Editorial Thumbnail Frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFECE6] border-b border-[#171717]/15">
        {project.previewKind ? (
          <LiveSitePreview kind={project.previewKind} hostname={hostname} />
        ) : !imageFailed ? (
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

        {/* Top-left editorial index marker (only on photo thumbnails so browser bar stays crisp) */}
        {!project.previewKind && (
          <div
            className="absolute top-4 left-4 px-2.5 py-1 border border-[#171717] text-[11px] font-bold tracking-[0.12em] text-[#171717]"
            style={{backgroundColor: accentBg}}
          >
            PROJECT {project.index}
          </div>
        )}
      </div>

      {/* Content Block */}
      <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-6">
        <div>
          {/* Unboxed metadata line */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-[#666666] mb-2.5">
            {project.previewKind && (
              <>
                <span className="font-mono font-bold text-[#171717]">
                  {project.index}
                </span>
                <span aria-hidden="true">·</span>
              </>
            )}
            <span className="uppercase tracking-[0.12em] text-[#171717] font-semibold">
              {project.category}
            </span>
            <span aria-hidden="true">·</span>
            <span className={hasLiveUrl ? 'font-semibold text-[#171717]' : ''}>
              {hasLiveUrl ? 'Live Website' : project.statusLabel || 'Coming Soon'}
            </span>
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
              <span className="font-semibold text-[#171717] mr-1.5">Focus:</span>
              {project.technologies.join(' · ')}
            </p>
          )}

          {/* Primary Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-[0.14em] uppercase border border-[#171717] bg-[#F8F7F3] text-[#171717] group-hover:bg-[#171717] group-hover:text-[#F8F7F3] transition-colors duration-150 whitespace-nowrap shrink-0">
              {hasLiveUrl ? 'VIEW PROJECT' : 'VIEW DETAILS'}
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>

            {hasLiveUrl ? (
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#666666] truncate max-w-[200px]">
                <Globe className="w-3.5 h-3.5 shrink-0 text-[#171717]" />
                <span className="truncate">{hostname}</span>
              </span>
            ) : (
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
