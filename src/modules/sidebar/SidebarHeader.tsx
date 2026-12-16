import type { TFunction } from 'i18next';

import { FolderPlus, PanelLeftClose, RefreshCw, Search, X } from '@/shared/ui/PanelIcons';
import { PanelBrand } from '@/shared/ui/PanelBrand';
import type { SidebarSearchMode } from '@/shared/types';
import SidebarModeTabs from '@/modules/sidebar/SidebarModeTabs';

type SidebarHeaderProps = {
  isPWA: boolean;
  isMobile: boolean;
  isLoading: boolean;
  projectsCount: number;
  runningSessionsCount: number;
  archivedSessionsCount: number;
  isArchivedSessionsLoading: boolean;
  searchFilter: string;
  onSearchFilterChange: (value: string) => void;
  onClearSearchFilter: () => void;
  searchMode: SidebarSearchMode;
  onSearchModeChange: (mode: SidebarSearchMode) => void;
  onRefresh: () => void;
  isRefreshing: boolean;
  onShowHome?: () => void;
  onCreateProject: () => void;
  onCollapseSidebar: () => void;
  t: TFunction;
};

/** Rendered by SidebarContent at the top of the panel for the search box, search-mode tabs, refresh and new-project actions. */
export default function SidebarHeader({
  isPWA,
  isMobile,
  isLoading,
  projectsCount,
  runningSessionsCount,
  archivedSessionsCount,
  isArchivedSessionsLoading,
  searchFilter,
  onSearchFilterChange,
  onClearSearchFilter,
  searchMode,
  onSearchModeChange,
  onRefresh,
  isRefreshing,
  onShowHome,
  onCreateProject,
  onCollapseSidebar,
  t,
}: SidebarHeaderProps) {
  const showSearchTools = (projectsCount > 0 || runningSessionsCount > 0 || archivedSessionsCount > 0 || isArchivedSessionsLoading) && !isLoading;
  const searchPlaceholder = searchMode === 'conversations'
    ? t('search.conversationsPlaceholder')
    : searchMode === 'archived'
      ? t('search.archivedPlaceholder', 'Search archived sessions...')
      : searchMode === 'running'
        ? t('search.runningPlaceholder', 'Search running sessions...')
        : t('projects.searchPlaceholder');

  return (
    <div className="rail-head" data-pwa={isPWA}>
      <div className="rail-top">
        <button type="button" className="rail-brand" onClick={onShowHome} title={t('actions.home', 'Home')}>
          <PanelBrand />
        </button>
        <button className="panel-icon" onClick={onRefresh} disabled={isRefreshing}
          aria-label={t('tooltips.refresh')} title={t('tooltips.refresh')}>
          <RefreshCw size={17} className={isRefreshing ? 'animate-spin' : ''} />
        </button>
        <button className="panel-icon" onClick={onCollapseSidebar}
          aria-label={t('tooltips.hideSidebar')} title={t('tooltips.hideSidebar')}>
          {isMobile ? <X size={20} /> : <PanelLeftClose size={18} />}
        </button>
      </div>
      <button className="panel-action rail-new" onClick={onCreateProject} title={t('tooltips.createProject')}>
        <FolderPlus size={18} />{t('actions.newProject', 'New project')}
      </button>
      {showSearchTools && <>
        <div className="rail-find">
          <Search size={16} aria-hidden />
          <input type="text" value={searchFilter} placeholder={searchPlaceholder} aria-label={searchPlaceholder}
            autoComplete="off" spellCheck={false} onChange={event => onSearchFilterChange(event.currentTarget.value)} />
          {searchFilter && (
            <button type="button" aria-label={t('tooltips.clearSearch')} onClick={onClearSearchFilter}><X size={16} /></button>
          )}
        </div>
        <div className="rail-modes">
          <SidebarModeTabs searchMode={searchMode} onSearchModeChange={onSearchModeChange}
            runningSessionsCount={runningSessionsCount} t={t} />
        </div>
      </>}
    </div>
  );
}
