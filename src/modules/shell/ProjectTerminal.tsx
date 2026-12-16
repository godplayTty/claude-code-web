import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import Shell from '@/modules/shell/Shell';
import { MCP_PROVIDER_NAMES } from '@/shared/constants';
import { readSelectedProvider } from '@/shared/selectedProvider';
import type { Project, ProjectSession } from '@/shared/types';

type ProjectTerminalProps = {
  project: Project;
  session: ProjectSession | null;
};

/** The project-workspace tab keeps system commands separate from conversations with the selected CLI. */
export default function ProjectTerminal({ project, session }: ProjectTerminalProps) {
  const { t } = useTranslation();
  // Start with a prompt that accepts shell commands, even when a chat is open.
  const [useAgent, setUseAgent] = useState(false);
  const provider = session?.__provider || readSelectedProvider();
  const modeControl = (
    <div role="group" aria-label={t('tabs.shell')} className="panel-shell-modes">
      <button type="button" aria-pressed={!useAgent} onClick={() => setUseAgent(false)}>Bash</button>
      <button type="button" aria-pressed={useAgent} onClick={() => setUseAgent(true)}>
        {MCP_PROVIDER_NAMES[provider]} CLI
      </button>
    </div>
  );

  // Remount the socket on a mode or directory change. The server keeps both PTYs
  // separately, so a command cannot go to the last project's shell or to a chat.
  return (
    <Shell
      key={`${project.fullPath || project.path || project.projectId}:${useAgent ? provider : 'bash'}`}
      selectedProject={project}
      selectedSession={useAgent ? session : null}
      initialCommand={useAgent ? null : 'exec bash -i'}
      isPlainShell={!useAgent}
      modeControl={modeControl}
      autoConnect
    />
  );
}
