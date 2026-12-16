import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { FileIcon, XIcon } from '@/shared/ui/PanelIcons';
import { ImageLightbox } from '@/modules/chat/transcript/ChatMessageImages';

type ComposerAttachmentProps = {
  file: File;
  disabled?: boolean;
  onRemove: () => void;
};

function fileSize(bytes: number, ru: boolean) {
  if (bytes < 1024) return `${bytes} ${ru ? 'Б' : 'B'}`;
  if (bytes < 1048576) return `${Math.round(bytes / 1024)} ${ru ? 'КБ' : 'KB'}`;
  return `${(bytes / 1048576).toFixed(1)} ${ru ? 'МБ' : 'MB'}`;
}

/** One pending file in the composer. Image previews use local object URLs until Send. */
export default function ComposerAttachment({ file, disabled, onRemove }: ComposerAttachmentProps) {
  const { t, i18n } = useTranslation('chat');
  const [preview, setPreview] = useState<string>();
  const [expanded, setExpanded] = useState(false);
  const isImage = file.type.startsWith('image/') && file.type !== 'image/svg+xml';
  const label = t('input.remove', { name: file.name, defaultValue: 'Remove {{name}}' });

  useEffect(() => {
    if (!isImage) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file, isImage]);

  return (
    <div className="pending-file">
      {isImage ? (
        <button type="button" className="file-thumb" disabled={!preview}
          onClick={() => setExpanded(true)} aria-label={t('misc.expandImage', { name: file.name })}>
          {preview && <img src={preview} alt={file.name} />}
        </button>
      ) : <span className="file-thumb"><FileIcon size={22} /></span>}
      <div className="file-label">
        <span title={file.name}>{file.name}</span>
        <small>{fileSize(file.size, i18n.language.startsWith('ru'))}</small>
      </div>
      <button className="file-remove" type="button" onClick={onRemove} disabled={disabled}
        aria-label={label} title={label}><XIcon size={15} /></button>
      {expanded && preview && (
        <ImageLightbox src={preview} alt={file.name} onClose={() => setExpanded(false)} />
      )}
    </div>
  );
}
