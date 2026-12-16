import * as Select from '@radix-ui/react-select';
import { useRef, useState } from 'react';

import { Check, ChevronDown, ChevronUp, Folder } from '@/shared/ui/PanelIcons';

export type PanelOption = {
  value: string;
  label: string;
  detail?: string;
  group?: string;
  disabled?: boolean;
};

type PanelSelectProps = {
  id?: string;
  label?: string;
  className?: string;
  project?: boolean;
  value: string | number;
  disabled?: boolean;
  required?: boolean;
  items: PanelOption[];
  onValueChange: (value: string) => void;
};

// Radix reserves "" for an unselected field. Prefix real values so an optional
// blank entry can be selected again without colliding with an actual file path.
function encodeOption(value: string) {
  return `v:${value}`;
}

/** One touch and keyboard picker for projects, preferences, Git and task forms. */
export function PanelSelect({
  id, label, value, items, className = '', disabled, required, onValueChange, project = false,
}: PanelSelectProps) {
  const button = useRef<HTMLButtonElement>(null);
  const [container, setContainer] = useState<HTMLDialogElement | null>(null);
  const selected = items.find(item => item.value === String(value));
  const placeholder = required && !value;
  const groups = new Map<string, PanelOption[]>();
  for (const item of items) {
    const key = item.group ?? '';
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)?.push(item);
  }

  return (
    <Select.Root
      disabled={disabled || !items.length}
      required={required}
      value={placeholder || !selected ? '' : encodeOption(selected.value)}
      onValueChange={key => {
        if (key.startsWith('v:')) onValueChange(key.slice(2));
      }}
      onOpenChange={open => {
        // A visible native dialog sits in the browser's top layer above body portals.
        if (open) setContainer(button.current?.closest<HTMLDialogElement>('dialog[open]') ?? null);
      }}
    >
      <Select.Trigger
        ref={button}
        id={id}
        aria-label={label}
        title={selected?.detail || selected?.label}
        className={`panel-select ${project ? 'desk-picker' : 'panel-field'} ${className}`}
      >
        {project && <Folder size={19} />}
        <Select.Value placeholder={selected?.label || label || '—'}>
          {project ? <><strong>{selected?.label}</strong><bdi>{selected?.detail}</bdi></> : selected?.label}
        </Select.Value>
        <Select.Icon asChild><ChevronDown size={16} className="select-chevron" /></Select.Icon>
      </Select.Trigger>
      <Select.Portal container={container}>
        <Select.Content
          data-escape-layer=""
          className="select-surface"
          data-project={project || undefined}
          position="popper"
          align="start"
          sideOffset={6}
          collisionPadding={10}
          hideWhenDetached
          aria-label={label}
          onClick={event => event.stopPropagation()}
          onMouseDown={event => event.stopPropagation()}
        >
          <Select.ScrollUpButton className="select-scroll"><ChevronUp size={15} /></Select.ScrollUpButton>
          <Select.Viewport className="select-scroll-area">
            {Array.from(groups, ([name, options]) => (
              <Select.Group key={name}>
                {name && <Select.Label className="select-group">{name}</Select.Label>}
                {options.map(item => (
                  <Select.Item
                    key={item.value}
                    value={encodeOption(item.value)}
                    disabled={item.disabled || (required && !item.value)}
                    className="select-item"
                    textValue={item.label}
                    title={item.detail || item.label}
                  >
                    {project && <Folder size={17} />}
                    <Select.ItemText>
                      <span className="select-copy">
                        <span>{item.label}</span>
                        {item.detail && <bdi>{item.detail}</bdi>}
                      </span>
                    </Select.ItemText>
                    <Select.ItemIndicator className="select-mark"><Check size={16} /></Select.ItemIndicator>
                  </Select.Item>
                ))}
              </Select.Group>
            ))}
          </Select.Viewport>
          <Select.ScrollDownButton className="select-scroll"><ChevronDown size={15} /></Select.ScrollDownButton>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}
