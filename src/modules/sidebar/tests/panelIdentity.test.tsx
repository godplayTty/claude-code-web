import assert from 'node:assert/strict';

import { fireEvent, render } from '@testing-library/react';
import type { TFunction } from 'i18next';
import { test, vi } from 'vitest';

import SidebarFooter from '@/modules/sidebar/SidebarFooter';
import { PanelBrand } from '@/shared/ui/PanelBrand';

vi.mock('@/modules/auth', () => ({ useAuth: () => ({ logout: vi.fn() }) }));
vi.mock('@/modules/sidebar/ClaudeUsage', () => ({ ClaudeUsage: () => null }));
vi.mock('@/shared/context/ThemeContext', () => ({ useTheme: () => ({ isDarkMode: false, toggleDarkMode: vi.fn() }) }));
vi.mock('react-i18next', () => ({ useTranslation: () => ({ t: (key: string) => key }) }));

const t = ((key: string, fallback?: string) => fallback ?? key) as unknown as TFunction;

function setup() {
  const onShowSettings = vi.fn();
  const { container } = render(
    <div>
      <PanelBrand />
      <SidebarFooter updateAvailable={false} restartRequired={false} releaseInfo={null} latestVersion={null}
        currentVersion="1.0" onShowVersionModal={vi.fn()} onShowSettings={onShowSettings} t={t} />
    </div>,
  );
  const details = container.querySelector('details')!;
  const summary = container.querySelector('summary')!;
  const about = container.querySelector<HTMLButtonElement>('.rail-about-link')!;
  const outside = container.querySelector<HTMLButtonElement>('.rail-settings')!;
  return { container, details, summary, about, outside, onShowSettings };
}

test('a WebKit focusout with no new target leaves the action available until the click', () => {
  const { details, summary, about, onShowSettings } = setup();
  details.open = true;
  fireEvent.pointerDown(about);
  fireEvent.blur(summary, { relatedTarget: null });
  assert.equal(details.open, true);
  fireEvent.click(about);
  assert.equal(details.open, false);
  assert.deepEqual(onShowSettings.mock.calls, [['about']]);
});

test('footer closes on an outside pointer, focus or Escape and links only to the author', () => {
  const { container, details, summary, about, outside } = setup();
  assert.equal(container.querySelector('.panel-wordmark')?.textContent, 'Claude Code');
  assert.equal(details.querySelectorAll('a').length, 1);
  assert.equal(details.querySelector('a')?.href, 'https://semen4ik.online/');
  assert.match(details.textContent ?? '', /SEMEN4ik/);
  assert.doesNotMatch(details.textContent ?? '', /github|cloudcli|siteboon|discord/i);
  details.open = true;
  fireEvent.pointerDown(outside);
  assert.equal(details.open, false);
  details.open = true;
  outside.focus();
  assert.equal(details.open, false);
  details.open = true;
  fireEvent.keyDown(about, { key: 'Escape' });
  assert.equal(details.open, false);
  assert.equal(document.activeElement, summary);
});
