import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { PANEL_AUTHOR, PANEL_SITE, PANEL_URL } from '@/shared/constants';
import { PanelBrand } from '@/shared/ui/PanelBrand';
import { Lock, ArrowUpRight } from '@/shared/ui/PanelIcons';

type AuthScreenLayoutProps = {
  title: string;
  description: string;
  children: ReactNode;
  footerText: string;
  logo?: ReactNode;
};

/** Shared login and single-account setup page of the auth module. */
export default function AuthScreenLayout({
  title, description, children, logo,
}: AuthScreenLayoutProps) {
  const { t, i18n } = useTranslation('auth');
  const ru = i18n.language === 'ru';
  return (
    <main className="panel-gate">
      <section className="gate-content">
        <header>{logo ?? <PanelBrand />}</header>
        <div className="gate-form">
          <h1>{title}</h1>
          <p>{description}</p>
          {children}
        </div>
        <footer>
          {window.location.protocol === 'https:' && (
            <span><Lock size={15}/>{ru ? 'Соединение защищено' : 'Secure connection'}</span>
          )}
          <a className="gate-signature" href={PANEL_URL} target="_blank" rel="noopener noreferrer">
            <span>{t('branding.author', 'Created by')} {PANEL_AUTHOR}</span>
            <span>{PANEL_SITE} <ArrowUpRight size={14} aria-hidden="true" /></span>
          </a>
        </footer>
      </section>
      <div className="gate-print" aria-hidden="true"><img src="/panel/ridge.webp" alt=""/></div>
    </main>
  );
}
