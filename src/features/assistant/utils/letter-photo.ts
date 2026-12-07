import { File } from 'expo-file-system';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';

const MAX_SIDE = 2000;

/** A JPEG of at most 4 megapixels, ready to send. Delete it after sending. */
export async function prepareLetterPhoto(uri: string, width: number, height: number): Promise<File> {
  const scale = Math.min(1, MAX_SIDE / Math.max(width || MAX_SIDE, height || MAX_SIDE));
  const context = ImageManipulator.manipulate(uri);
  if (scale < 1) context.resize({ width: Math.round((width || MAX_SIDE) * scale) });
  const image = await context.renderAsync();
  const saved = await image.saveAsync({ format: SaveFormat.JPEG, compress: 0.8 });
  return new File(saved.uri);
}

export function deleteQuietly(uri: string | undefined) {
  if (!uri) return;
  try {
    const file = new File(uri);
    if (file.exists) file.delete();
  } catch {}
}
