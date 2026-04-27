export type ElementType = 'text' | 'image' | 'shape' | 'background';

export type FontWeight = 'normal' | 'bold' | '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900';
export type FontStyle = 'normal' | 'italic' | 'oblique';
export type TextAlign = 'left' | 'center' | 'right' | 'justify';

export interface CanvasSize {
  width: number;
  height: number;
  label: string;
}

export interface ExportOptions {
  format: 'png' | 'jpg';
  quality: number;
  multiplier: number;
}

export interface EditorState {
  canvasSize: CanvasSize;
  zoom: number;
  backgroundColor: string;
  activeObjectId: string | null;
  history: string[];
  historyIndex: number;
}

export interface TextProperties {
  text: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: FontWeight;
  fontStyle: FontStyle;
  textAlign: TextAlign;
  fill: string;
  underline: boolean;
  linethrough: boolean;
  charSpacing: number;
  lineHeight: number;
  opacity: number;
}

export interface ImageProperties {
  src: string;
  opacity: number;
  filters: string[];
}

export interface ShapeProperties {
  fill: string;
  stroke: string;
  strokeWidth: number;
  opacity: number;
  rx?: number;
  ry?: number;
}

export type ToolType = 'select' | 'text' | 'image' | 'rectangle' | 'circle' | 'triangle' | 'line';

export interface Template {
  id: string;
  name: string;
  thumbnail: string;
  canvasData: string;
  size: CanvasSize;
}

export const CANVAS_PRESETS: CanvasSize[] = [
  { width: 800, height: 600, label: 'Standard (800×600)' },
  { width: 1920, height: 1080, label: 'Full HD (1920×1080)' },
  { width: 1080, height: 1080, label: 'Square (1080×1080)' },
  { width: 1080, height: 1920, label: 'Story (1080×1920)' },
  { width: 595, height: 842, label: 'A4 Portrait (595×842)' },
  { width: 842, height: 595, label: 'A4 Landscape (842×595)' },
  { width: 1200, height: 628, label: 'Social Banner (1200×628)' },
];
