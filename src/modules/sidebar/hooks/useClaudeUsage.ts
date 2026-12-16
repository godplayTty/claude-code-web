import { useCallback, useEffect, useRef, useState } from 'react';

import { api } from '@/shared/api';

type UsageWindow = { usedPercent: number; resetsAt: number | null };
type Snapshot = {
  fiveHour: UsageWindow | null;
  sevenDay: UsageWindow | null;
  sampledAt: number;
  timeZone: string;
  stale: boolean;
};

function validWindow(value: UsageWindow | null) {
  return value === null || (Number.isFinite(value?.usedPercent) && value.usedPercent >= 0
    && value.usedPercent <= 100 && (value.resetsAt === null || Number.isFinite(value.resetsAt)));
}

/** Authenticated panel request only. Refresh visible tabs, without waking an idle browser. */
export function useClaudeUsage() {
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const current = useRef<AbortController | null>(null);
  const checkedAt = useRef(0);

  const update = useCallback(async (refresh = false) => {
    if (current.current || document.hidden) return;
    if (!refresh && Date.now() - checkedAt.current < 60_000) return;
    const controller = new AbortController();
    current.current = controller;
    setLoading(true);
    const timeout = window.setTimeout(() => controller.abort(), 24_000);
    try {
      const response = await api.panelUsage(refresh, controller.signal);
      if (!response.ok) throw new Error();
      const data: Snapshot = await response.json();
      if (!Number.isFinite(data?.sampledAt) || !validWindow(data.fiveHour) || !validWindow(data.sevenDay)
        || (!data.fiveHour && !data.sevenDay) || typeof data.timeZone !== 'string') throw new Error();
      new Intl.DateTimeFormat('en', { timeZone: data.timeZone });
      if (current.current !== controller) return;
      checkedAt.current = Date.now();
      setSnapshot(data);
      setFailed(false);
    } catch {
      if (current.current !== controller) return;
      setFailed(true);
      setSnapshot(previous => previous && Date.now() - previous.sampledAt < 1_800_000 ? previous : null);
    } finally {
      clearTimeout(timeout);
      if (current.current === controller) {
        current.current = null;
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const tick = () => { void update(); };
    tick();
    const interval = window.setInterval(tick, 300_000);
    document.addEventListener('visibilitychange', tick);
    window.addEventListener('online', tick);
    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', tick);
      window.removeEventListener('online', tick);
      current.current?.abort();
      current.current = null;
    };
  }, [update]);

  return { snapshot, loading, stale: Boolean(failed || snapshot?.stale), refresh: () => update(true) };
}
