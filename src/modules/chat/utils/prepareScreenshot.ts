// Leave enough room for base64 expansion in a 10 MB image block.
export const SCREENSHOT_BYTE_BUDGET = 7_000_000;
const LIMIT_PX = 8000;

/** Validate local screenshots before upload. Ordinary files and in-budget images pass byte for byte. */
export async function prepareScreenshot(file: File): Promise<File> {
  if (!/^image\/(png|jpeg|gif|webp)$/.test(file.type) || typeof Image.prototype.decode !== 'function') return file;
  const src = URL.createObjectURL(file);
  const image = new Image();
  const ru = document.documentElement.lang.startsWith('ru');
  try {
    image.src = src;
    await image.decode();
    const length = Math.max(image.naturalWidth, image.naturalHeight);
    if (!length) throw new Error();
    if (file.size <= SCREENSHOT_BYTE_BUDGET && length <= LIMIT_PX) return file;
    if (file.type === 'image/gif') throw new Error();
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    if (!context) throw new Error();
    // Large photographs and very tall captures get a bounded, readable rendition.
    // Use browser-native WebP, or PNG if the encoder is unavailable (e.g. Safari).
    let scale = Math.min(1, 4096 / length);
    for (let attempt = 0; attempt < 4; attempt++) {
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      context.imageSmoothingQuality = 'high';
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/webp', .94));
      if (blob?.size && blob.size <= SCREENSHOT_BYTE_BUDGET) {
        const name = file.name.replace(/\.[^.]+$/, '') + (blob.type === 'image/webp' ? '.webp' : '.png');
        return new File([blob], name, { type: blob.type, lastModified: file.lastModified });
      }
      scale *= .73;
    }
    throw new Error();
  } catch {
    throw new Error(ru
      ? 'Не удалось подготовить изображение. Сохраните его в PNG или JPG меньшего размера.'
      : 'Could not prepare image. Save it as a smaller PNG or JPEG.');
  } finally {
    URL.revokeObjectURL(src);
  }
}
