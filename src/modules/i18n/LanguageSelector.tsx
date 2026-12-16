

import { useTranslation } from 'react-i18next';

import { PanelSelect } from '@/shared/ui/PanelSelect';
import { Languages } from '@/shared/ui/PanelIcons';
import { languages } from '@/modules/i18n/languages';

type LanguageSelectorProps = {
  compact?: boolean;
};

/**
 * Language Selector Component
 *
 * A dropdown component for selecting the application language.
 * Automatically updates the i18n language and persists it as a user preference.
 *
 * Used by the settings module (appearance tab) and the quick-settings-panel module
 * so the user can switch language from either surface.
 *
 * Props:
 * @param {boolean} compact - If true, uses compact style (default: false)
 */
export default function LanguageSelector({ compact = false }: LanguageSelectorProps) {
  const { i18n, t } = useTranslation('settings');

  // Compact style for QuickSettingsPanel
  if (compact) {
    return (
      <div className="flex items-center justify-between rounded-lg border border-transparent bg-muted/50 p-3 transition-colors hover:border-border hover:bg-accent">
        <span className="flex items-center gap-2 text-sm text-foreground">
          <Languages className="h-4 w-4 text-muted-foreground" />
          {t('account.language')}
        </span>
        <PanelSelect
          label={t('account.languageLabel')}
          value={i18n.resolvedLanguage || i18n.language}
          onValueChange={language => { void i18n.changeLanguage(language); }}
          className="w-auto min-w-[120px] max-w-[160px]"
          items={languages.map(lang => ({ value: lang.value, label: lang.nativeName }))}
        />
      </div>
    );
  }

  // Full style for Settings page
  return (
    <div className="flex items-center justify-between px-4 py-3.5">
      <div>
        <div className="text-sm font-medium text-foreground">
          {t('account.languageLabel')}
        </div>
        <div className="mt-0.5 text-xs text-muted-foreground">
          {t('account.languageDescription')}
        </div>
      </div>
      <PanelSelect
        label={t('account.languageLabel')}
        value={i18n.resolvedLanguage || i18n.language}
        onValueChange={language => { void i18n.changeLanguage(language); }}
        className="w-36"
        items={languages.map(lang => ({ value: lang.value, label: lang.nativeName }))}
      />
    </div>
  );
}
