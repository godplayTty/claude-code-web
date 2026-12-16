import { useTranslation } from 'react-i18next';

import { Download } from '@/shared/ui/PanelIcons';

/** This link is opened only on explicit request. No session token is attached. */
export function PanelSource() {
  const { t } = useTranslation('sidebar');
  return (
    <a className="rail-source" href="https://semen4ik.online/downloads/claude-code-web.zip" target="_blank" rel="noopener noreferrer">
      <Download size={16} aria-hidden="true" />
      {t('actions.source', 'Download panel source')}
    </a>
  );
}
