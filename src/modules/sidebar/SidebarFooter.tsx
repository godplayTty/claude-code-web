import type { TFunction } from 'i18next';
import { useEffect, useRef } from 'react';

import { PANEL_AUTHOR, PANEL_SITE, PANEL_URL } from '@/shared/constants';
import { PanelSource } from '@/shared/ui/PanelSource';
import { ClaudeUsage } from '@/modules/sidebar/ClaudeUsage';
import { useAuth } from '@/modules/auth';
import { useTheme } from '@/shared/context/ThemeContext';
import { Settings, Moon, Sun, MoreHorizontal, Info, LogIn, ArrowUpRight, ArrowUpCircle, AlertTriangle } from '@/shared/ui/PanelIcons';
import type { ReleaseInfo } from '@/shared/types';

type SidebarFooterProps = {
  updateAvailable: boolean;
  restartRequired: boolean;
  releaseInfo: ReleaseInfo | null;
  latestVersion: string | null;
  currentVersion: string;
  onShowVersionModal: () => void;
  onShowSettings: (tab?: 'about') => void;
  t: TFunction;
};

/** Rendered by SidebarContent at the bottom of the panel for settings, update status and author information. */
export default function SidebarFooter({
  updateAvailable,
  restartRequired,
  releaseInfo,
  latestVersion,
  onShowVersionModal,
  onShowSettings,
  t,
}: SidebarFooterProps) {
  const { logout } = useAuth();
  const menuRef = useRef<HTMLDetailsElement>(null);

  // WebKit can blur <summary> before the click without focusing the button.
  // Dismiss only if the next pointer or keyboard target is actually outside.
  useEffect(() => {
    const dismissOutside = (event: Event) => {
      const menu = menuRef.current;
      if (menu?.open && !event.composedPath().includes(menu)) menu.open = false;
    };
    document.addEventListener('pointerdown', dismissOutside, true);
    document.addEventListener('focusin', dismissOutside, true);
    return () => {
      document.removeEventListener('pointerdown', dismissOutside, true);
      document.removeEventListener('focusin', dismissOutside, true);
    };
  }, []);
  const { isDarkMode, toggleDarkMode } = useTheme();
  const themeLabel = isDarkMode ? t('actions.light', 'Light theme') : t('actions.dark', 'Dark theme');
  return (
    <div className="flex-shrink-0" style={{ paddingBottom: 'env(safe-area-inset-bottom, 0)' }}>
      {/* Restart-required banner: the running server version differs from the
          installed/frontend version (updated but not restarted). */}
      {restartRequired && (
        <>
          <div className="nav-divider" />
          <div className="px-2 py-1.5 md:px-2 md:py-1.5">
            <div className="flex items-center gap-2.5 rounded-lg border border-amber-300/60 bg-amber-50/80 px-2.5 py-2 dark:border-amber-700/40 dark:bg-amber-900/15">
              <AlertTriangle className="h-4 w-4 flex-shrink-0 text-amber-500 dark:text-amber-400" />
              <span className="min-w-0 flex-1 text-xs font-medium text-amber-700 dark:text-amber-300">
                {t('version.restartRequired')}
              </span>
            </div>
          </div>
        </>
      )}

      {/* Update banner */}
      {updateAvailable && (
        <>
          <div className="nav-divider" />
          {/* Desktop update */}
          <div className="hidden px-2 py-1.5 md:block">
            <button
              className="group flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-blue-50/80 dark:hover:bg-blue-900/15"
              onClick={onShowVersionModal}
            >
              <div className="relative flex-shrink-0">
                <ArrowUpCircle className="h-4 w-4 text-blue-500 dark:text-blue-400" />
                <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 animate-pulse rounded-full bg-blue-500" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="block truncate text-sm font-normal text-blue-600 dark:text-blue-300">
                  {releaseInfo?.title || `v${latestVersion}`}
                </span>
                <span className="text-[10px] text-blue-500/70 dark:text-blue-400/60">
                  {t('version.updateAvailable')}
                </span>
              </div>
            </button>
          </div>

          {/* Mobile update */}
          <div className="px-3 py-2 md:hidden">
            <button
              className="flex h-11 w-full items-center gap-3 rounded-xl border border-blue-200/60 bg-blue-50/80 px-3.5 transition-all active:scale-[0.98] dark:border-blue-700/40 dark:bg-blue-900/15"
              onClick={onShowVersionModal}
            >
              <div className="relative flex-shrink-0">
                <ArrowUpCircle className="h-4 w-4 text-blue-500 dark:text-blue-400" />
                <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 animate-pulse rounded-full bg-blue-500" />
              </div>
              <div className="min-w-0 flex-1 text-left">
                <span className="block truncate text-sm font-normal text-blue-600 dark:text-blue-300">
                  {releaseInfo?.title || `v${latestVersion}`}
                </span>
                <span className="text-xs text-blue-500/70 dark:text-blue-400/60">
                  {t('version.updateAvailable')}
                </span>
              </div>
            </button>
          </div>
        </>
      )}

      <ClaudeUsage />
      <div className="rail-foot">
        <button className="rail-settings" onClick={() => onShowSettings()}>
          <Settings size={18} />{t('actions.settings')}
        </button>
        <button className="panel-icon" onClick={toggleDarkMode} aria-label={themeLabel} title={themeLabel}>
          {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <details ref={menuRef} onKeyDown={event => {
          if (event.key === 'Escape') {
            event.currentTarget.open = false;
            event.currentTarget.querySelector('summary')?.focus();
          }
        }}>
          <summary className="panel-icon" aria-label={t('actions.help','About')} title={t('actions.help','About')}>
            <MoreHorizontal size={19} />
          </summary>
          <div className="rail-info">
            <a className="rail-author" href={PANEL_URL} target="_blank" rel="noopener noreferrer">
              <span>
                <span>{t('actions.author', 'Created by')} {PANEL_AUTHOR}</span>
                <strong>{PANEL_SITE}</strong>
              </span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <button type="button" className="rail-about-link" onClick={event => {
              const menu = event.currentTarget.closest('details');
              if (menu) menu.open = false;
              onShowSettings('about');
            }}>
              <Info size={16} aria-hidden="true" />{t('actions.about', 'About')}
            </button>
            <PanelSource />
            <button type="button" className="rail-logout" onClick={logout}>
              <LogIn size={17} />{t('auth:logout.button', 'Sign out')}
            </button>
          </div>
        </details>
      </div>
    </div>
  );
}
