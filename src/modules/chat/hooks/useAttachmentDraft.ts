import { useCallback, useState, type SetStateAction } from 'react';

import { MAX_CHAT_ATTACHMENT_COUNT, MAX_CHAT_ATTACHMENT_SIZE_BYTES } from '@/shared/constants';
import type { AttachmentRejection } from '@/shared/types';

type Draft = { files: File[]; rejections: AttachmentRejection[]; uploading: boolean };
const empty: Draft = { files: [], rejections: [], uploading: false };
const imageTypes = new Set(['image/png', 'image/jpeg', 'image/webp', 'image/gif']);

/**
 * Only hold pending files in memory. Bind all callbacks, including completion of
 * asynchronous sends, to the chat or new-project draft that owns the files.
 */
export function useAttachmentDraft(scope: string | null) {
  const [drafts, setDrafts] = useState<Map<string | null, Draft>>(() => new Map());
  const update = useCallback((reduce: (previous: Draft) => Draft) => {
    setDrafts(all => {
      const current = all.get(scope) ?? empty;
      const next = reduce(current);
      if (current === next) return all;
      const copy = new Map(all);
      if (next.files.length || next.rejections.length || next.uploading) copy.set(scope, next);
      else copy.delete(scope);
      return copy;
    });
  }, [scope]);

  const setAttachedFiles = useCallback((value: SetStateAction<File[]>) => {
    update(previous => ({
      ...previous,
      files: typeof value === 'function' ? value(previous.files) : value,
    }));
  }, [update]);

  const setAttachmentRejections = useCallback((rejections: AttachmentRejection[]) => {
    update(previous => ({ ...previous, rejections }));
  }, [update]);

  const setUploading = useCallback((uploading: boolean) => {
    update(previous => ({ ...previous, uploading }));
  }, [update]);

  const handleAttachmentFiles = useCallback((files: File[]) => {
    if (!files.length) return;
    // A single functional update also observes consecutive pastes before React renders.
    update(previous => {
      const accepted = [...previous.files];
      const rejections: AttachmentRejection[] = [];
      for (const file of files) {
        if (!file) continue;
        const fileName = file.name || 'File';
        if (!file.size) rejections.push({ fileName, reason: 'empty' });
        else if (file.size > MAX_CHAT_ATTACHMENT_SIZE_BYTES) rejections.push({ fileName, reason: 'too-large' });
        else if (accepted.length >= MAX_CHAT_ATTACHMENT_COUNT) rejections.push({ fileName, reason: 'too-many' });
        else if ((file.type.startsWith('image/') && file.type !== 'image/svg+xml' && !imageTypes.has(file.type)) ||
          (!file.type && /\.(heic|heif|avif|tiff?|bmp|ico)$/i.test(fileName))) {
          rejections.push({ fileName, reason: 'image-format' });
        } else {
          const ext = fileName.match(/\.(png|jpe?g|gif|webp)$/i)?.[1].toLowerCase();
          if (!file.type && ext) {
            accepted.push(new File([file], fileName, {
              type: 'image/' + (ext === 'jpg' ? 'jpeg' : ext), lastModified: file.lastModified,
            }));
          } else {
            accepted.push(file);
          }
        }
      }
      return { ...previous, files: accepted, rejections };
    });
  }, [update]);

  const draft = drafts.get(scope) ?? empty;
  return {
    attachedFiles: draft.files, attachmentRejections: draft.rejections, isUploading: draft.uploading,
    setAttachedFiles, setAttachmentRejections, handleAttachmentFiles, setUploading,
  };
}
