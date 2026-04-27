import { ExportOptions } from '@/types/editor.types';
import type { Canvas } from 'fabric';

/**
 * Export the Fabric canvas as an image file (PNG or JPEG) and trigger browser download.
 * Uses the native fabric canvas.toDataURL API.
 */
export async function exportCanvasAsImage(
  canvas: Canvas,
  filename: string,
  options: ExportOptions = { format: 'png', quality: 1, multiplier: 2 }
): Promise<void> {
  const { format, quality, multiplier } = options;

  // Deselect all objects before export so selection handles aren't visible
  canvas.discardActiveObject();
  canvas.renderAll();

  const dataURL = canvas.toDataURL({
    format: format === 'jpg' ? 'jpeg' : 'png',
    quality,
    multiplier,
  });

  const link = document.createElement('a');
  link.href = dataURL;
  link.download = `${filename}.${format}`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Convert a File (from <input type="file">) to a base64 data URL.
 */
export function fileToDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/**
 * Generate a simple UUID for keying objects.
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

/**
 * Clamp a number within [min, max].
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
