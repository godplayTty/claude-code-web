import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { workspaceCaption } from '@/shared/utils';
import { PANEL_NAME } from '@/shared/constants';
import { PanelSelect } from '@/shared/ui/PanelSelect';
import MobileMenuButton from '@/modules/project-workspace/MobileMenuButton';
import { useProjectSidebarState } from '@/modules/project-workspace/context/ProjectsStateContext';
import { useWebSocket } from '@/shared/context/WebSocketContext';
import { ArrowUpRight, FolderPlus, History, MessageSquare, Plus } from '@/shared/ui/PanelIcons';
import { PanelBrand } from '@/shared/ui/PanelBrand';

type WorkspaceHomeProps = { isMobile: boolean; onMenuClick: () => void };

/** Start a session in an explicit working directory or resume one from the server. */
export default function WorkspaceHome({ isMobile, onMenuClick }: WorkspaceHomeProps) {
  const { t, i18n } = useTranslation('common');
  const { sidebarSharedProps: { projects, onSessionSelect, onNewSession } } = useProjectSidebarState();
  const { isConnected } = useWebSocket();
  // This choice is local to the launcher. Selecting a folder here does not create a session.
  const [picked, setPicked] = useState('');
  const current = projects.find(p => p.projectId === picked)
    ?? projects.find(p => p.isStarred)
    ?? projects.find(p => p.displayName === PANEL_NAME)
    ?? projects[0];
  const recent = useMemo(() => projects.flatMap(project =>
    (project.sessions ?? []).map(session => ({
      project, session,
      timestamp: Date.parse(session.lastActivity ?? session.updated_at ?? session.createdAt ?? session.created_at ?? '') || 0,
    })),
  ).filter(({ session }) => session.id && !session.archived && !session.isArchived)
    .sort((a, b) => b.timestamp - a.timestamp).slice(0, 7), [projects]);
  const date = useMemo(() => new Intl.DateTimeFormat(i18n.resolvedLanguage, {
    day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: import.meta.env.VITE_PANEL_ZONE || 'UTC',
  }), [i18n.resolvedLanguage]);

  return (
    <main className="desk-home">
      <header className="desk-bar pwa-header-safe">
        {isMobile ? <><MobileMenuButton onMenuClick={onMenuClick} /><PanelBrand /></> :
          <h1>{t('desk.title', 'Workspace')}</h1>}
        <span className="desk-status" role="status" data-online={isConnected}>
          {isConnected ? t('desk.online', 'Connected') : t('desk.offline', 'Connecting…')}
        </span>
      </header>
      <div className="desk-scroll">
        <div className="desk-body">
          <section className="desk-launcher" aria-label={t('desk.title', 'Workspace')}>
            <img className="desk-scenery" src="/panel/ridge.webp" alt="" />
            <div className="desk-prompt">
              <h2 className="panel-headline">{t('desk.start', 'Where shall we start?')}</h2>
              {current ? <>
                <PanelSelect
                  project
                  value={current.projectId}
                  label={t('desk.pick', 'Choose project')}
                  onValueChange={setPicked}
                  items={projects.map(project => ({
                    value: project.projectId,
                    label: project.displayName,
                    detail: workspaceCaption(project.fullPath, t('common:desk.workspaceFolder', 'Workspace folder')),
                  }))}
                />
                <button className="panel-action" onClick={() => onNewSession(current)}>
                  <Plus size={17} />{t('desk.newChat', 'New chat')}
                </button>
              </> : (
                <button className="panel-action" onClick={() => window.dispatchEvent(new Event('cloudcli:create-project'))}>
                  <FolderPlus size={18} />{t('desk.create', 'Create project')}
                </button>
              )}
            </div>
          </section>
          <section className="desk-recent">
            <div className="desk-section-title">
              <History size={19} />
              <h2>{t('desk.recent', 'Recent chats')}</h2>
              {recent.length > 0 && <span>{t('desk.time', 'Server time')}</span>}
            </div>
            {recent.length === 0 && <p>{t('desk.empty', 'Your conversations will appear here.')}</p>}
            {recent.map(({ project, session, timestamp }) => (
              <button key={session.id} className="desk-resume" onClick={() => {
                onSessionSelect({ ...session, __projectId: project.projectId });
              }}>
                <MessageSquare size={18} />
                <span className="desk-chat-name">{session.summary || session.title || session.name || t('desk.untitled', 'Untitled')}</span>
                <span className="desk-folder" title={workspaceCaption(project.fullPath, t('common:desk.workspaceFolder', 'Workspace folder'))}>{project.displayName}</span>
                <time dateTime={timestamp ? new Date(timestamp).toISOString() : undefined}>
                  {timestamp ? date.format(timestamp) : ''}
                </time>
                <ArrowUpRight size={16} />
              </button>
            ))}
          </section>
        </div>
      </div>
    </main>
  );
}
