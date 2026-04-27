import { AIPosterTheme } from '@/lib/editor/plugins/ai-module';

export interface Template extends AIPosterTheme {
  id: string;
  name: string;
  category: 'Social Media' | 'Marketing' | 'Business' | 'Events' | 'Education' | 'Personal' | 'Seasonal' | 'E-commerce';
  thumbnail: string;
}

export const POSTER_TEMPLATES: Template[] = [
  // --- BUSINESS ---
  {
    id: 'biz-1',
    name: 'Modern Corp',
    category: 'Business',
    thumbnail: '#0f172a',
    background: { type: 'color', color: '#0f172a' },
    elements: [
      { type: 'text', content: 'INNOVATION', fontSize: 100, color: '#38bdf8', x: 50, y: 150 },
      { type: 'text', content: 'DRIVING THE FUTURE', fontSize: 30, color: '#ffffff', x: 55, y: 260 },
      { type: 'image', query: 'modern office architecture', x: 50, y: 350, width: 700 },
    ]
  },
  {
    id: 'biz-2',
    name: 'Product Launch',
    category: 'Marketing',
    thumbnail: '#18181b',
    background: { type: 'gradient', colors: ['#18181b', '#3f3f46'] },
    elements: [
      { type: 'text', content: 'THE NEW ERA', fontSize: 60, color: '#ffffff', x: 50, y: 100 },
      { type: 'text', content: 'Sleek. Fast. Minimal.', fontSize: 30, color: '#a1a1aa', x: 50, y: 180 },
      { type: 'image', query: 'minimalist smart watch', x: 100, y: 300, width: 600 },
    ]
  },
  {
    id: 'biz-3',
    name: 'Flash Sale',
    category: 'Marketing',
    thumbnail: '#dc2626',
    background: { type: 'color', color: '#dc2626' },
    elements: [
      { type: 'text', content: '70% OFF', fontSize: 150, color: '#ffffff', x: 50, y: 120 },
      { type: 'text', content: 'LIMITED TIME ONLY', fontSize: 40, color: '#fef08a', x: 60, y: 280 },
      { type: 'image', query: 'luxury shopping bags', x: 50, y: 400, width: 700 },
    ]
  },
  {
    id: 'biz-4',
    name: 'Real Estate',
    category: 'Marketing',
    thumbnail: '#27272a',
    background: { type: 'color', color: '#27272a' },
    elements: [
      { type: 'text', content: 'LUXURY LIVING', fontSize: 70, color: '#eab308', x: 50, y: 80 },
      { type: 'image', query: 'modern luxury villa house', x: 0, y: 250, width: 800 },
      { type: 'text', content: 'Starting at $2.5M', fontSize: 40, color: '#ffffff', x: 50, y: 1050 },
    ]
  },

  // --- EVENTS ---
  {
    id: 'event-1',
    name: 'Techno Night',
    category: 'Events',
    thumbnail: '#000000',
    background: { type: 'gradient', colors: ['#000000', '#4c1d95'] },
    elements: [
      { type: 'text', content: 'TECHNO', fontSize: 180, color: '#c026d3', x: 40, y: 150 },
      { type: 'image', query: 'dj mixing console neon', x: 50, y: 400, width: 700 },
    ]
  },
  {
    id: 'event-2',
    name: 'Jazz Lounge',
    category: 'Events',
    thumbnail: '#44403c',
    background: { type: 'color', color: '#44403c' },
    elements: [
      { type: 'text', content: 'JAZZ NIGHT', fontSize: 100, color: '#f59e0b', x: 50, y: 100 },
      { type: 'text', content: 'Live at The Blue Note', fontSize: 30, color: '#d6d3d1', x: 55, y: 220 },
      { type: 'image', query: 'saxophone player smoke', x: 50, y: 350, width: 700 },
    ]
  },
  {
    id: 'event-3',
    name: 'Beach Bash',
    category: 'Events',
    thumbnail: '#0284c7',
    background: { type: 'gradient', colors: ['#0284c7', '#0ea5e9', '#7dd3fc'] },
    elements: [
      { type: 'text', content: 'WAVES', fontSize: 140, color: '#ffffff', x: 50, y: 100 },
      { type: 'image', query: 'summer party beach', x: 0, y: 350, width: 800 },
    ]
  },

  // --- EDUCATION ---
  {
    id: 'edu-1',
    name: 'Coding Bootcamp',
    category: 'Education',
    thumbnail: '#064e3b',
    background: { type: 'color', color: '#064e3b' },
    elements: [
      { type: 'text', content: 'BUILD THE WEB', fontSize: 80, color: '#10b981', x: 50, y: 100 },
      { type: 'image', query: 'code on computer screen', x: 50, y: 300, width: 700 },
      { type: 'text', content: 'JOIN NOW', fontSize: 40, color: '#ffffff', x: 300, y: 1050 },
    ]
  },
  {
    id: 'edu-2',
    name: 'Webinar Pro',
    category: 'Education',
    thumbnail: '#1e293b',
    background: { type: 'gradient', colors: ['#1e293b', '#334155'] },
    elements: [
      { type: 'text', content: 'FREE WEBINAR', fontSize: 60, color: '#38bdf8', x: 50, y: 100 },
      { type: 'text', content: 'Scale Your Business', fontSize: 40, color: '#ffffff', x: 50, y: 180 },
      { type: 'image', query: 'business person presentation', x: 50, y: 300, width: 700 },
    ]
  },

  // --- CREATIVE ---
  {
    id: 'creative-1',
    name: 'Art Gallery',
    category: 'Personal',
    thumbnail: '#fafafa',
    background: { type: 'color', color: '#ffffff' },
    elements: [
      { type: 'text', content: 'ABSTRACT', fontSize: 90, color: '#000000', x: 50, y: 100 },
      { type: 'image', query: 'modern abstract painting', x: 50, y: 250, width: 700 },
      { type: 'text', content: 'June 12 - July 15', fontSize: 30, color: '#525252', x: 50, y: 1050 },
    ]
  },
  {
    id: 'creative-2',
    name: 'Cyberpunk',
    category: 'Personal',
    thumbnail: '#2e1065',
    background: { type: 'gradient', colors: ['#2e1065', '#000000'] },
    elements: [
      { type: 'text', content: 'NO FUTURE', fontSize: 120, color: '#f472b6', x: 40, y: 150 },
      { type: 'image', query: 'cyberpunk street droids', x: 0, y: 400, width: 800 },
    ]
  },
  // --- ADDITIONAL TEMPLATES ---
  {
    id: 'biz-5',
    name: 'Fashion Week',
    category: 'Marketing',
    thumbnail: '#000000',
    background: { type: 'color', color: '#000000' },
    elements: [
      { type: 'text', content: 'VOGUE', fontSize: 180, color: '#ffffff', x: 50, y: 100 },
      { type: 'image', query: 'fashion runaway model', x: 100, y: 400, width: 600 },
    ]
  },
  {
    id: 'event-4',
    name: 'Gamer Con',
    category: 'Events',
    thumbnail: '#1e3a8a',
    background: { type: 'gradient', colors: ['#1e3a8a', '#1e40af', '#3b82f6'] },
    elements: [
      { type: 'text', content: 'PLAY', fontSize: 150, color: '#ffffff', x: 100, y: 150 },
      { type: 'image', query: 'gaming setup neon', x: 50, y: 400, width: 700 },
    ]
  },
  {
    id: 'edu-3',
    name: 'Design School',
    category: 'Education',
    thumbnail: '#be123c',
    background: { type: 'color', color: '#be123c' },
    elements: [
      { type: 'text', content: 'CREATE', fontSize: 120, color: '#ffffff', x: 50, y: 100 },
      { type: 'image', query: 'graphic design tablet art', x: 50, y: 350, width: 700 },
    ]
  },
  {
    id: 'soc-1-blue',
    name: 'Story Peak',
    category: 'Social Media',
    thumbnail: '#000000',
    background: { type: 'color', color: '#111' },
    elements: [
      { type: 'text', content: 'NEW POST', fontSize: 80, color: '#facc15', x: 50, y: 100 },
      { type: 'image', query: 'aesthetic nature sunset', x: 0, y: 300, width: 800 },
    ]
  }
];
