import { fireEvent, render, screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';

import '@/modules/i18n';
import ProjectTerminal from '@/modules/shell/ProjectTerminal';
import { useShellRuntime } from '@/modules/shell/hooks/useShellRuntime';

vi.mock('@/modules/shell/hooks/useShellRuntime', () => ({
  useShellRuntime: vi.fn(() => ({
    isConnected: true, isInitialized: true, isConnecting: false,
    terminalContainerRef: { current: null }, terminalRef: { current: null },
    wsRef: { current: null }, connectToShell: vi.fn(), disconnectFromShell: vi.fn(),
  })),
}));
vi.mock('@/modules/shell/TerminalShortcutsPanel', () => ({ default: () => null }));

test('the project terminal separates Bash from a selected chat and never inherits chat bypass', () => {
  const project = { projectId: 'site', displayName: 'Site', fullPath: '/srv/site' };
  const session = { id: 'existing', __provider: 'claude' as const };
  const current = () => vi.mocked(useShellRuntime).mock.lastCall?.[0];
  const view = render(<ProjectTerminal project={project} session={session} />);

  expect(current()).toMatchObject({
    selectedProject: project, selectedSession: null, isPlainShell: true,
    initialCommand: 'exec bash -i', autoConnect: true, bypassPermissions: false,
  });
  const firstShell = view.container.querySelector('.panel-shell-modes');
  fireEvent.click(screen.getByRole('button', { name: 'Claude CLI' }));
  expect(current()).toMatchObject({
    selectedSession: session, isPlainShell: false, initialCommand: null, bypassPermissions: false,
  });
  expect(firstShell?.isConnected).toBe(false);
  fireEvent.click(screen.getByRole('button', { name: 'Bash' }));
  expect(current()).toMatchObject({ isPlainShell: true, selectedSession: null });
  const previous = view.container.querySelector('.panel-shell-modes');
  view.rerender(<ProjectTerminal project={{ ...project, fullPath: '/srv/other' }} session={null} />);
  expect(previous?.isConnected).toBe(false);
  expect(current()?.selectedProject?.fullPath).toBe('/srv/other');
});
