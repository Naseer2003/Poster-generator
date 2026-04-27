import { CanvasSize } from '@/types/editor.types';

export const DEFAULT_CANVAS_SIZE: CanvasSize = {
  width: 800,
  height: 600,
  label: 'Standard (800×600)',
};

export const FONT_FAMILIES = [
  'Inter',
  'Roboto',
  'Open Sans',
  'Montserrat',
  'Playfair Display',
  'Lato',
  'Poppins',
  'Oswald',
  'Raleway',
  'Merriweather',
  'Ubuntu',
  'Nunito',
  'Source Sans 3',
  'PT Serif',
  'Dancing Script',
  'Bebas Neue',
  'Pacifico',
  'Lobster',
  'Georgia',
  'Arial',
  'Times New Roman',
  'Courier New',
  'Verdana',
  'Trebuchet MS',
];

export const FONT_SIZES = [8, 10, 12, 14, 16, 18, 20, 24, 28, 32, 36, 40, 48, 56, 64, 72, 80, 96, 120, 144];

export const PRESET_COLORS = [
  '#ffffff', '#000000', '#f8fafc', '#1e293b',
  '#ef4444', '#f97316', '#eab308', '#22c55e',
  '#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899',
  '#dc2626', '#ea580c', '#ca8a04', '#16a34a',
  '#0891b2', '#2563eb', '#7c3aed', '#db2777',
  '#fca5a5', '#fdba74', '#fde047', '#86efac',
  '#67e8f9', '#93c5fd', '#c4b5fd', '#f9a8d4',
];

export const GRADIENT_PRESETS = [
  { label: 'Sunset', value: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)' },
  { label: 'Ocean', value: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
  { label: 'Forest', value: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)' },
  { label: 'Neon', value: 'linear-gradient(135deg, #f953c6 0%, #b91d73 100%)' },
  { label: 'Sky', value: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)' },
  { label: 'Midnight', value: 'linear-gradient(135deg, #0c3483 0%, #a2b6df 100%)' },
  { label: 'Flame', value: 'linear-gradient(135deg, #f83600 0%, #f9d423 100%)' },
  { label: 'Berry', value: 'linear-gradient(135deg, #9d50bb 0%, #6e48aa 100%)' },
];

export const DEFAULT_TEXT_PROPS = {
  fontFamily: 'Inter',
  fontSize: 32,
  fontWeight: 'normal' as const,
  fontStyle: 'normal' as const,
  fill: '#1e293b',
  textAlign: 'left' as const,
  underline: false,
  linethrough: false,
  charSpacing: 0,
  lineHeight: 1.2,
  opacity: 1,
};

export const DEFAULT_SHAPE_PROPS = {
  fill: '#7c3aed',
  stroke: 'transparent',
  strokeWidth: 0,
  opacity: 1,
};

export const ZOOM_LEVELS = [25, 33, 50, 67, 75, 100, 125, 150, 200];
