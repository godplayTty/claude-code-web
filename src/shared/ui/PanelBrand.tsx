import { PANEL_NAME } from '@/shared/constants';
import { Terminal } from '@/shared/ui/PanelIcons';

/** Common panel signature for authentication, settings and navigation. */
export function PanelBrand() {
  return (
    <span className="panel-brand">
      <span className="panel-mark" aria-hidden="true"><Terminal /></span>
      <span className="panel-wordmark">{PANEL_NAME}</span>
    </span>
  );
}
