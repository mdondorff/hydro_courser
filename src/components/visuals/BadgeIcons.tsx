import React, { useId } from 'react';

export interface BadgeIconProps {
  badgeId: string;
  unlocked: boolean;
  size?: number;
  className?: string;
}

interface BadgePalette {
  ring: string;
  bgStart: string;
  bgEnd: string;
  accent: string;
  label: string;
}

function getBadgePalette(badgeId: string): BadgePalette {
  switch (badgeId) {
    case 'badge-m1':
      return {
        ring: '#0E7490',
        bgStart: '#ECFEFF',
        bgEnd: '#CFFAFE',
        accent: '#0E7490',
        label: 'Flux Tracker Badge',
      };
    case 'badge-m2':
      return {
        ring: '#2563EB',
        bgStart: '#EFF6FF',
        bgEnd: '#DBEAFE',
        accent: '#1D4ED8',
        label: 'Storm Reader Badge',
      };
    case 'badge-m3':
      return {
        ring: '#0D9488',
        bgStart: '#F0FDFA',
        bgEnd: '#CCFBF1',
        accent: '#0F766E',
        label: 'Vapor Whisperer Badge',
      };
    case 'badge-m4':
      return {
        ring: '#B45309',
        bgStart: '#FFFBEB',
        bgEnd: '#FEF3C7',
        accent: '#92400E',
        label: 'Soil Explorer Badge',
      };
    case 'badge-m5':
      return {
        ring: '#0284C7',
        bgStart: '#F0F9FF',
        bgEnd: '#E0F2FE',
        accent: '#0369A1',
        label: 'River Navigator Badge',
      };
    case 'badge-m6':
      return {
        ring: '#2F6F4E',
        bgStart: '#ECFDF5',
        bgEnd: '#FEF3C7',
        accent: '#1E5631',
        label: 'Master Hydrologist Badge',
      };
    case 'badge-streak-3':
      return {
        ring: '#EA580C',
        bgStart: '#FFF7ED',
        bgEnd: '#FFEDD5',
        accent: '#C2410C',
        label: '3-Day Streak Badge',
      };
    case 'badge-reviewer':
      return {
        ring: '#4F46E5',
        bgStart: '#EEF2FF',
        bgEnd: '#E0E7FF',
        accent: '#4338CA',
        label: 'Concept Solidifier Badge',
      };
    case 'badge-perfectionist':
      return {
        ring: '#D97706',
        bgStart: '#FEFCE8',
        bgEnd: '#FEF08A',
        accent: '#B45309',
        label: 'Perfectionist Hydrologist Badge',
      };
    default:
      return {
        ring: '#0E7490',
        bgStart: '#F0FDFA',
        bgEnd: '#E0F2FE',
        accent: '#0E7490',
        label: 'Hydrology Achievement Badge',
      };
  }
}

function renderEmblem(badgeId: string, unlocked: boolean, accent: string): React.ReactNode {
  const stroke = unlocked ? accent : '#94A3B8';
  const fill = unlocked ? accent : '#CBD5E1';

  switch (badgeId) {
    /* Module 1: Water Cycle Loop & Central Droplet */
    case 'badge-m1':
      return (
        <g>
          <path
            d="M 22 36 A 14 14 0 0 1 46 26"
            fill="none"
            stroke={stroke}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <polygon points="48,29 47,21 41,25" fill={stroke} />
          <path
            d="M 50 36 A 14 14 0 0 1 26 46"
            fill="none"
            stroke={stroke}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <polygon points="24,43 25,51 31,47" fill={stroke} />
          <path
            d="M 36 24 C 41 31 43 35 43 39 A 7 7 0 0 1 29 39 C 29 35 31 31 36 24 Z"
            fill={fill}
            opacity={unlocked ? '0.95' : '0.6'}
          />
        </g>
      );

    /* Module 2: Storm Cloud & Rain Streaks */
    case 'badge-m2':
      return (
        <g>
          <path
            d="M 24 38 C 19 38 17 34 18 30 C 19 26 23 25 26 26 C 28 21 34 19 39 22 C 43 20 49 23 50 28 C 54 29 56 33 54 36 C 53 38 50 38 47 38 Z"
            fill={fill}
            opacity={unlocked ? '0.92' : '0.6'}
          />
          <g stroke={stroke} strokeWidth="2.6" strokeLinecap="round">
            <line x1="27" y1="43" x2="24" y2="50" />
            <line x1="36" y1="43" x2="33" y2="52" />
            <line x1="45" y1="43" x2="42" y2="50" />
          </g>
        </g>
      );

    /* Module 3: Forest Pine & Shimmering Vapor Wisps */
    case 'badge-m3':
      return (
        <g>
          <polygon points="36,26 24,46 48,46" fill={fill} opacity={unlocked ? '0.92' : '0.55'} />
          <polygon points="36,21 27,36 45,36" fill={stroke} opacity={unlocked ? '0.95' : '0.6'} />
          <line x1="36" y1="46" x2="36" y2="53" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          {/* Vapor wisps */}
          <path d="M 23 29 Q 20 24 23 19" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
          <path d="M 49 29 Q 52 24 49 19" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
        </g>
      );

    /* Module 4: Stratified Soil Layers & Percolating Drop */
    case 'badge-m4':
      return (
        <g>
          {/* Droplet entering top */}
          <path d="M 36 17 C 39.5 22 41 25 41 27.5 A 5 5 0 0 1 31 27.5 C 31 25 32.5 22 36 17 Z" fill={unlocked ? '#0E7490' : '#94A3B8'} />
          {/* Soil strata bars */}
          <rect x="20" y="34" width="32" height="5" rx="2.5" fill={fill} opacity="0.95" />
          <rect x="22" y="42" width="28" height="5" rx="2.5" fill={fill} opacity="0.72" />
          <rect x="25" y="50" width="22" height="4.5" rx="2.2" fill={unlocked ? '#0E7490' : '#94A3B8'} opacity="0.88" />
        </g>
      );

    /* Module 5: Winding Valley River & Peak Wave */
    case 'badge-m5':
      return (
        <g>
          <path
            d="M 19 46 C 24 46 27 24 33 24 C 39 24 41 42 53 46"
            fill="none"
            stroke={stroke}
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <circle cx="33" cy="24" r="3.4" fill={unlocked ? '#0E7490' : '#94A3B8'} />
          <path
            d="M 22 52 Q 36 47 50 52"
            fill="none"
            stroke={stroke}
            strokeWidth="2"
            strokeDasharray="3 2.5"
            strokeLinecap="round"
          />
        </g>
      );

    /* Module 6: Master Hydrologist Compass Star + Budyko Curve */
    case 'badge-m6':
      return (
        <g>
          {/* Compass Star */}
          <polygon
            points="36,16 39.8,32.2 56,36 39.8,39.8 36,56 32.2,39.8 16,36 32.2,32.2"
            fill={unlocked ? '#D97706' : '#CBD5E1'}
            stroke={stroke}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <circle cx="36" cy="36" r="5" fill={unlocked ? '#2F6F4E' : '#94A3B8'} />
          <circle cx="36" cy="36" r="2" fill="#FFFFFF" />
        </g>
      );

    /* Streak Badge: Flame + Water Drop */
    case 'badge-streak-3':
      return (
        <g>
          <path
            d="M 36 17 C 44 26 48 33 48 40 A 12 12 0 0 1 24 40 C 24 33 28 28 31 24 C 31 28 33 29 34 29 C 33 25 34 21 36 17 Z"
            fill={fill}
            opacity={unlocked ? '0.95' : '0.6'}
          />
          <path
            d="M 36 33 C 39 37 40 39.5 40 42 A 4 4 0 0 1 32 42 C 32 39.5 33 37 36 33 Z"
            fill={unlocked ? '#FEF3C7' : '#F1F5F9'}
          />
        </g>
      );

    /* Reviewer Badge: Topographic Shield + Check */
    case 'badge-reviewer':
      return (
        <g>
          <path
            d="M 36 18 L 49 23 V 35 C 49 44 43.5 50 36 53 C 28.5 50 23 44 23 35 V 23 Z"
            fill={fill}
            opacity={unlocked ? '0.92' : '0.55'}
          />
          <path
            d="M 30 36 L 34.5 40.5 L 43 30.5"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      );

    /* Perfectionist Badge: Precision Crown / Medal Star */
    case 'badge-perfectionist':
      return (
        <g>
          <polygon
            points="36,18 41.2,29 53,30.5 44.3,38.8 46.6,50.5 36,44.8 25.4,50.5 27.7,38.8 19,30.5 30.8,29"
            fill={fill}
            opacity={unlocked ? '0.96' : '0.58'}
            stroke={stroke}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <circle cx="36" cy="36" r="4" fill="#FFFFFF" opacity="0.85" />
        </g>
      );

    /* Default Topographic Star Seal */
    default:
      return (
        <g>
          <polygon
            points="36,19 41,30 52,31.5 44,39 46,50 36,44.5 26,50 28,39 20,31.5 31,30"
            fill={fill}
            opacity={unlocked ? '0.92' : '0.58'}
          />
        </g>
      );
  }
}

export const BadgeIcon: React.FC<BadgeIconProps> = ({
  badgeId,
  unlocked,
  size = 64,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const palette = getBadgePalette(badgeId);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 72 72"
      role="img"
      aria-label={`${palette.label} (${unlocked ? 'Unlocked' : 'Locked'})`}
      className={`shrink-0 select-none ${className}`}
    >
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={palette.bgStart} />
          <stop offset="100%" stopColor={palette.bgEnd} />
        </linearGradient>
      </defs>

      {/* Outer Medallion Circle */}
      {unlocked ? (
        <>
          <circle
            cx="36"
            cy="36"
            r="32"
            fill={`url(#${uid}-bg)`}
            stroke={palette.ring}
            strokeWidth="3"
          />
          {/* Subtle editorial inner topographic contour ring */}
          <circle
            cx="36"
            cy="36"
            r="26.5"
            fill="none"
            stroke={palette.ring}
            strokeWidth="1"
            strokeDasharray="3 3"
            opacity="0.45"
          />
        </>
      ) : (
        <>
          <circle
            cx="36"
            cy="36"
            r="32"
            className="fill-[#F3F0E6] dark:fill-slate-800/90 stroke-[#CBD5E1] dark:stroke-slate-600"
            strokeWidth="2.4"
            strokeDasharray="5 3"
          />
          <circle
            cx="36"
            cy="36"
            r="26.5"
            fill="none"
            className="stroke-[#E2DFD3] dark:stroke-slate-700"
            strokeWidth="1"
          />
        </>
      )}

      {/* Emblem Icon */}
      <g opacity={unlocked ? 1 : 0.65}>
        {renderEmblem(badgeId, unlocked, palette.accent)}
      </g>

      {/* Tiny subtle lock badge when locked */}
      {!unlocked && (
        <g transform="translate(49, 49)">
          <circle
            cx="8"
            cy="8"
            r="8.5"
            className="fill-slate-200 dark:fill-slate-700 stroke-white dark:stroke-slate-900"
            strokeWidth="1.5"
          />
          <rect x="4.5" y="7.5" width="7" height="5.2" rx="1.2" className="fill-slate-500 dark:fill-slate-300" />
          <path
            d="M 6 7.5 V 5.8 A 2 2 0 0 1 10 5.8 V 7.5"
            fill="none"
            className="stroke-slate-500 dark:stroke-slate-300"
            strokeWidth="1.4"
          />
        </g>
      )}
    </svg>
  );
};

export default BadgeIcon;
