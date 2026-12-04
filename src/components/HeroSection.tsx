import {useState} from 'react';
import {ArrowDownRight, Github, Instagram, Linkedin, Mail} from 'lucide-react';
import {
  FloatingFolderItem,
  HERO_FOLDERS,
  PROFILE,
  SOCIAL_LINKS,
} from '../data/portfolioData';
import {FloatingFolder} from './FloatingFolder';

interface HeroSectionProps {
  onFolderAction: (folder: FloatingFolderItem) => void;
}

export function HeroSection({onFolderAction}: HeroSectionProps) {
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [placeholderNotice, setPlaceholderNotice] = useState<string | null>(null);

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({behavior: 'smooth'});
  };

  const renderSocialIcon = (id: string) => {
    switch (id) {
      case 'linkedin':
        return <Linkedin className="w-4 h-4" />;
      case 'email':
        return <Mail className="w-4 h-4" />;
      case 'instagram':
        return <Instagram className="w-4 h-4" />;
      case 'github':
        return <Github className="w-4 h-4" />;
      default:
        return null;
    }
  };

  return (
    <section id="home" className="relative overflow-hidden border-b border-[#171717]/12">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-stretch">
          {/* Left Column: Editorial Typographic Hierarchy */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div>
              <p className="text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-[#666666] mb-4">
                HELLO, I&apos;M SHARLA
              </p>

              {/* Oversized Display Headline with Overlapping Script */}
              <div className="relative pt-2 pb-4">
                <span
                  aria-hidden="true"
                  className="font-script text-4xl sm:text-5xl lg:text-6xl text-[#FF9C60] block -mb-3 sm:-mb-5 ml-1 sm:ml-2 select-none -rotate-2"
                >
                  Sharla Nathania
                </span>
                <h1 className="font-display text-[4.5rem] sm:text-[6.5rem] lg:text-[7.5rem] xl:text-[8.5rem] font-extrabold uppercase tracking-[-0.02em] leading-[0.88] text-[#171717] text-balance">
                  PERSONAL
                  <br />
                  PORTFOLIO
                </h1>
              </div>

              <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-[#444444]">
                Business-minded, creative, and passionate about building meaningful
                projects through technology, entrepreneurship, and collaboration.
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#work"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('#work');
                  }}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase bg-[#171717] text-[#F8F7F3] hover:bg-[#333333] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
                >
                  EXPLORE MY WORK
                  <ArrowDownRight className="w-4 h-4" />
                </a>

                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('#contact');
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase border border-[#171717] text-[#171717] hover:bg-[#171717] hover:text-[#F8F7F3] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
                >
                  LET&apos;S CONNECT
                </a>
              </div>
            </div>

            {/* Social Links Strip */}
            <div className="pt-6 border-t border-[#171717]/12">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#666666] mr-2">
                  PROFILES
                </span>
                {SOCIAL_LINKS.map((item) => {
                  const hasUrl = item.url.trim().length > 0;
                  if (hasUrl) {
                    const isMail = item.url.startsWith('mailto:');
                    return (
                      <a
                        key={item.id}
                        href={item.url}
                        target={isMail ? undefined : '_blank'}
                        rel={isMail ? undefined : 'noopener noreferrer'}
                        aria-label={item.label}
                        className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#171717]/20 bg-white text-xs font-semibold tracking-wide text-[#171717] hover:border-[#171717] hover:bg-[#171717] hover:text-[#F8F7F3] transition-colors duration-150"
                      >
                        {renderSocialIcon(item.id)}
                        <span>{item.label}</span>
                      </a>
                    );
                  }

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        setPlaceholderNotice((prev) =>
                          prev === item.placeholderNote ? null : item.placeholderNote,
                        )
                      }
                      aria-label={`${item.label} placeholder`}
                      className="inline-flex items-center gap-2 px-3.5 py-2 border border-dashed border-[#171717]/30 bg-[#F8F7F3] text-xs font-medium tracking-wide text-[#666666] hover:border-[#171717] hover:text-[#171717] transition-colors duration-150 cursor-pointer"
                    >
                      {renderSocialIcon(item.id)}
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {placeholderNotice && (
                <p className="mt-2.5 text-xs text-[#666666]">
                  Editable social placeholder: <span className="font-medium text-[#171717]">{placeholderNotice}</span>
                </p>
              )}
            </div>
          </div>

          {/* Right Column: Portrait & Floating Editorial Folders */}
          <div className="lg:col-span-5 flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-[420px] sm:max-w-[460px] mx-auto lg:mx-0 py-6 px-4 sm:px-6">
              {/* Portrait Frame */}
              <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#171717] bg-[#EFECE6] shadow-[10px_10px_0px_0px_rgba(23,23,23,0.08)]">
                {!portraitFailed ? (
                  <img
                    src={PROFILE.heroPortrait}
                    alt="Portrait of Sharla Nathania Madina"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#EFECE6]">
                    <span className="font-display text-4xl font-bold text-[#171717]">
                      SHARLA NATHANIA
                    </span>
                    <span className="mt-2 text-xs uppercase tracking-[0.16em] text-[#666666]">
                      Portrait Placeholder
                    </span>
                  </div>
                )}
              </div>

              {/* Floating Colorful Folders */}
              {HERO_FOLDERS.map((folder) => (
                <FloatingFolder
                  key={folder.id}
                  folder={folder}
                  onSelect={onFolderAction}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Clean Editorial Discipline Strip */}
      <div className="border-t border-[#171717]/12 bg-white/60">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#666666]">
          <span>Business Development</span>
          <span aria-hidden="true" className="hidden sm:inline text-[#171717]/25">
            /
          </span>
          <span>Entrepreneurship</span>
          <span aria-hidden="true" className="hidden sm:inline text-[#171717]/25">
            /
          </span>
          <span>Project Management</span>
          <span aria-hidden="true" className="hidden sm:inline text-[#171717]/25">
            /
          </span>
          <span>Organizational Leadership</span>
          <span aria-hidden="true" className="hidden sm:inline text-[#171717]/25">
            /
          </span>
          <span>Technology</span>
        </div>
      </div>
    </section>
  );
}
