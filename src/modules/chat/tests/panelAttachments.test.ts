import { act, renderHook } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';

import { useAttachmentDraft } from '@/modules/chat/hooks/useAttachmentDraft';
import { prepareScreenshot } from '@/modules/chat/utils/prepareScreenshot';
import { uploadAttachmentFiles } from '@/modules/chat/utils/uploadAttachmentFiles';

afterEach(() => {
  vi.unstubAllGlobals();
});

it('keeps unsent files, errors and current upload at their source even after switching chats', () => {
  const view = renderHook((scope: string) => useAttachmentDraft(scope), { initialProps: 'a' });
  const a = new File(['image'], 'a.png', { type: 'image/png' });
  const b = new File(['file'], 'b.txt', { type: 'text/plain' });
  act(() => {
    view.result.current.handleAttachmentFiles([a, new File([], 'empty.txt')]);
    view.result.current.setUploading(true);
  });
  const previous = view.result.current;
  expect(previous.attachmentRejections).toEqual([{ fileName: 'empty.txt', reason: 'empty' }]);
  view.rerender('b');
  expect(view.result.current.attachedFiles).toEqual([]);
  expect(view.result.current.attachmentRejections).toEqual([]);
  expect(view.result.current.isUploading).toBe(false);
  act(() => {
    view.result.current.handleAttachmentFiles([b]);
    previous.setAttachedFiles([]);
    previous.setUploading(false);
  });
  expect(view.result.current.attachedFiles).toEqual([b]);
  view.rerender('a');
  expect(view.result.current.attachedFiles).toEqual([]);
  expect(view.result.current.isUploading).toBe(false);
});

it('does not silently submit unsupported image types or accept rapid pastes over the limit', () => {
  const { result } = renderHook(() => useAttachmentDraft('draft'));
  const screen = new File(['img'], 'image.png', { type: 'image/png' });
  act(() => {
    result.current.handleAttachmentFiles(new Array<File>(9).fill(screen));
    result.current.handleAttachmentFiles([new File(['a'], 'photo.heic', { type: 'image/heic' }), screen, screen]);
  });
  expect(result.current.attachedFiles).toHaveLength(10);
  expect(result.current.attachmentRejections.map(item => item.reason)).toEqual(['image-format', 'too-many']);
});

it('breaks a legal multi-file selection into bounded requests without changing its order', async () => {
  const files = Array.from({ length: 10 }, (_, index) => {
    const file = new File(['note'], `note${index}.txt`, { type: 'text/plain' });
    Object.defineProperty(file, 'size', { value: 10 * 1024 * 1024 });
    return file;
  });
  const batches: string[][] = [];
  vi.stubGlobal('fetch', vi.fn(async (_url: string, init: RequestInit) => {
    const names = (init.body as FormData).getAll('files').map(f => (f as File).name);
    batches.push(names);
    return new Response(JSON.stringify({ attachments: names }), { status: 200 });
  }));
  const result = await uploadAttachmentFiles(files, '12345678-1234-4234-8234-123456789abc');
  expect(batches.map(batch => batch.length)).toEqual([4, 4, 2]);
  expect(result).toEqual(files.map(f => f.name));
});

it('leaves normal-size screenshots unchanged and revokes temporary object URLs', async () => {
  const file = new File(['sample'], 'shot.png', { type: 'image/png' });
  const revoke = vi.fn();
  vi.stubGlobal('Image', class {
    naturalWidth = 1440;
    naturalHeight = 900;
    async decode() {}
  });
  vi.stubGlobal('URL', { createObjectURL: () => 'blob:test', revokeObjectURL: revoke });
  expect(await prepareScreenshot(file)).toBe(file);
  expect(revoke).toHaveBeenCalledWith('blob:test');
});

