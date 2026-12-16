import { useEffect, useId, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useClaudeUsage } from '@/modules/sidebar/hooks/useClaudeUsage';
import { AlertCircle, ChevronUp, RefreshCw } from '@/shared/ui/PanelIcons';

/** Pinned to the sidebar footer so both limits stay visible while scrolling chat history. */
export function ClaudeUsage() {
  const { t, i18n } = useTranslation('sidebar');
  const { snapshot, loading, stale, refresh } = useClaudeUsage();
  const [opened, setOpened] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  useEffect(() => {
    if (!opened) return;
    const dismiss = (event: Event) => {
      if (!root.current?.contains(event.target as Node)) setOpened(false);
    };
    const close = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.stopPropagation();
      event.preventDefault();
      setOpened(false);
      trigger.current?.focus();
    };
    const timer = window.setInterval(() => setNow(Date.now()), 10_000);
    document.addEventListener('pointerdown', dismiss, true);
    document.addEventListener('focusin', dismiss, true);
    document.addEventListener('keydown', close, true);
    return () => {
      clearInterval(timer);
      document.removeEventListener('pointerdown', dismiss, true);
      document.removeEventListener('focusin', dismiss, true);
      document.removeEventListener('keydown', close, true);
    };
  }, [opened]);
  const date = (timestamp: number, withDay: boolean) => new Intl.DateTimeFormat(i18n.resolvedLanguage, {
    timeZone: snapshot?.timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    ...(withDay ? { day: 'numeric', month: 'short' } : {}),
  }).format(timestamp);
  const labels = ['fiveHour', 'sevenDay'] as const;
  const recent = Boolean(snapshot && !stale && now - snapshot.sampledAt < 60_000);

  return (
    <div className="rail-quota" ref={root}>
      <button
        type="button" ref={trigger} className="quota-switch"
        aria-expanded={opened} aria-controls={opened ? panelId : undefined} title={t('usage.opens')}
        onClick={() => { setNow(Date.now()); setOpened(!opened); }}
      >
        <span className="quota-heading">
          {t('usage.title')}
          {stale && <AlertCircle size={14} aria-label={t('usage.stale')} />}
          <ChevronUp size={14} />
        </span>
        <span className="sr-only">{t('usage.consumed')}</span>
        {labels.map(key => {
          const used = snapshot?.[key]?.usedPercent;
          return (
            <span className="quota-row" data-near={(used ?? 0) >= 90} key={key}>
              <span>{t(`usage.${key}`)}</span>
              <span className="quota-track" aria-hidden="true">
                <span style={{ width: `${used ?? 0}%` }} />
              </span>
              <strong>{used === undefined ? '—' : `${used}%`}</strong>
            </span>
          );
        })}
      </button>
      {opened && (
        <section id={panelId} aria-label={t('usage.opens')} data-escape-layer="" className="quota-details">
          <div className="quota-headline">{t('usage.title')}</div>
          <div className="quota-zone">{t('usage.zone')} · {snapshot?.timeZone === 'America/New_York' ? t('usage.newYork') : snapshot?.timeZone ?? '—'}</div>
          {snapshot && labels.map(key => {
            const bucket = snapshot[key];
            return (
              <div className="quota-bucket" key={key}>
                <span>{t(`usage.${key}`)}</span>
                <strong>{bucket ? `${bucket.usedPercent}%` : '—'}</strong>
                <small>{bucket?.resetsAt ? `${t('usage.reset')} · ${date(bucket.resetsAt, true)}` : t('usage.unknown')}</small>
              </div>
            );
          })}
          <div className="quota-tools">
            <span role="status">{loading ? t('usage.loading') : !snapshot ? t('usage.unavailable')
              : stale ? t('usage.stale') : t('usage.updated', { time: date(snapshot.sampledAt, false) })}</span>
            <button type="button" disabled={loading || recent} title={recent ? t('usage.justNow') : t('usage.refresh')}
              aria-label={t('usage.refresh')} onClick={() => { setNow(Date.now()); void refresh(); }}>
              <RefreshCw size={16} className={loading ? 'motion-safe:animate-spin' : ''} />
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
