import { useTranslation } from 'react-i18next';

import { PANEL_AUTHOR, PANEL_SITE, PANEL_URL } from '@/shared/constants';
import { PanelBrand } from '@/shared/ui/PanelBrand';
import { ArrowUpRight } from '@/shared/ui/PanelIcons';
import { PanelSource } from '@/shared/ui/PanelSource';

export default function AboutTab() {
  const { t } = useTranslation('settings');
  return (
    <section className="panel-about" aria-labelledby="about-name">
      <div className="about-heading">
        <h3 id="about-name"><PanelBrand /></h3>
        <p>{t('about.description', 'Custom web edition for managing projects and chats on your server.')}</p>
      </div>
      <img className="about-landscape" src="/panel/ridge.webp" alt="" />
      <dl>
        <div>
          <dt>{t('about.author', 'Web panel author')}</dt>
          <dd>{PANEL_AUTHOR}</dd>
        </div>
        <div>
          <dt>{t('about.website', 'Website')}</dt>
          <dd>
            <a href={PANEL_URL} target="_blank" rel="noopener noreferrer">
              {PANEL_SITE}<ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </dd>
        </div>
      </dl>
      <PanelSource />
    </section>
  );
}
