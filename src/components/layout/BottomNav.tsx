import React from 'react';
import { BookOpen, Compass, RotateCcw, User, type LucideIcon } from 'lucide-react';

export type NavTab = 'path' | 'review' | 'guide' | 'profile';

export interface BottomNavProps {
  activeTab: NavTab;
  onChangeTab: (tab: NavTab) => void;
  mistakeCount?: number;
}

const NAV_ITEMS: Array<{
  id: NavTab;
  label: string;
  icon: LucideIcon;
}> = [
  { id: 'path', label: 'Path', icon: Compass },
  { id: 'review', label: 'Review', icon: RotateCcw },
  { id: 'guide', label: 'Field Guide', icon: BookOpen },
  { id: 'profile', label: 'Profile', icon: User },
];

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onChangeTab,
  mistakeCount = 0,
}) => {
  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#E2DFD3] bg-[#FFFFFF]/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <div className="mx-auto flex max-w-md items-stretch justify-around px-2 py-1.5">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = activeTab === id;
          const showBadge = id === 'review' && mistakeCount > 0;

          return (
            <button
              key={id}
              type="button"
              onClick={() => onChangeTab(id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex min-h-[52px] min-w-[64px] flex-1 flex-col items-center justify-center gap-0.5 rounded-2xl px-2 py-1.5 transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490] dark:focus-visible:ring-teal-400 ${
                isActive
                  ? 'bg-[#0E7490]/10 text-[#0E7490] dark:bg-teal-500/15 dark:text-teal-300'
                  : 'text-slate-500 hover:bg-[#F7F5EE] hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-slate-200'
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-0.5 h-1 w-8 rounded-full bg-[#0E7490] dark:bg-teal-400"
                />
              )}

              <span className="relative flex items-center justify-center">
                <Icon
                  className="h-5 w-5"
                  strokeWidth={isActive ? 2.4 : 2}
                />
                {showBadge && (
                  <span
                    aria-label={`${mistakeCount} concepts to solidify`}
                    className="absolute -right-3 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-amber-500 px-1 text-[10px] font-bold leading-none text-white shadow-sm ring-2 ring-white dark:ring-slate-900"
                  >
                    {mistakeCount > 99 ? '99+' : mistakeCount}
                  </span>
                )}
              </span>

              <span
                className={`text-[11px] leading-tight tracking-tight ${
                  isActive ? 'font-bold' : 'font-medium'
                }`}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
