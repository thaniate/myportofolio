import {PROFILE} from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="bg-[#F8F7F3] border-t border-[#171717]/15 py-8">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="text-xs font-medium tracking-[0.1em] text-[#666666]">
          © 2026 SHARLA NATHANIA MADINA. ALL RIGHTS RESERVED.
        </p>

        <div className="flex flex-wrap items-center gap-6 text-xs font-semibold tracking-[0.12em] text-[#171717]">
          <a href="#home" className="hover:underline underline-offset-4">
            BACK TO TOP
          </a>
          <a href={`mailto:${PROFILE.email}`} className="hover:underline underline-offset-4">
            EMAIL
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline underline-offset-4"
          >
            LINKEDIN
          </a>
        </div>
      </div>
    </footer>
  );
}
