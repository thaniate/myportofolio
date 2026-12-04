import {ACCENT_HEX, FloatingFolderItem} from '../data/portfolioData';

interface FloatingFolderProps {
  folder: FloatingFolderItem;
  onSelect: (folder: FloatingFolderItem) => void;
}

export function FloatingFolder({folder, onSelect}: FloatingFolderProps) {
  const fill = ACCENT_HEX[folder.color];

  return (
    <button
      type="button"
      onClick={() => onSelect(folder)}
      aria-label={`Jump to ${folder.label}: ${folder.subtitle}`}
      className={`group absolute ${folder.positionClass} ${folder.animationClass} z-20 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717] cursor-pointer`}
    >
      <div className="relative w-36 sm:w-44 transition-transform duration-200 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.03]">
        {/* Folder SVG silhouette */}
        <svg
          viewBox="0 0 180 120"
          className="w-full h-auto drop-shadow-[0_10px_18px_rgba(23,23,23,0.12)]"
          aria-hidden="true"
        >
          {/* Back tab */}
          <path
            d="M6 16 C6 10 10 6 16 6 L66 6 C72 6 75 9 79 14 L84 20 L164 20 C170 20 174 24 174 30 L174 106 C174 112 170 116 164 116 L16 116 C10 116 6 112 6 106 Z"
            fill={fill}
            stroke="#171717"
            strokeWidth="2"
          />
          {/* Inner paper sheet edge */}
          <rect
            x="16"
            y="24"
            width="148"
            height="12"
            rx="2"
            fill="#F8F7F3"
            stroke="#171717"
            strokeWidth="1.5"
          />
          {/* Front folder pocket */}
          <path
            d="M6 34 L174 34 L174 106 C174 112 170 116 164 116 L16 116 C10 116 6 112 6 106 Z"
            fill={fill}
            stroke="#171717"
            strokeWidth="2"
          />
        </svg>

        {/* Crisp editorial label inside the folder */}
        <div className="absolute inset-x-3.5 bottom-3 top-[38%] flex flex-col justify-between pointer-events-none">
          <span className="font-display text-sm sm:text-base font-bold tracking-wider text-[#171717] leading-none">
            {folder.label}
          </span>
          <div className="flex items-center justify-between text-[11px] font-medium text-[#171717]/80">
            <span className="truncate">{folder.subtitle}</span>
            <span className="transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true">
              →
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}
