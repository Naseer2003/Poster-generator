export type TemplateCategory = 
  | 'Social Media' 
  | 'Marketing' 
  | 'Business' 
  | 'Events' 
  | 'Education' 
  | 'Personal' 
  | 'Seasonal' 
  | 'E-commerce';

export interface Template {
  id: string;
  name: string;
  category: TemplateCategory;
  thumbnail: string;
  data: any;
}

export const PRO_TEMPLATES: Template[] = [
  // --- SOCIAL MEDIA ---
  {
    id: 'soc-1',
    name: 'Instagram Fashion Story',
    category: 'Social Media',
    thumbnail: '#fdf4ff',
    data: {
      version: '6.0.0',
      objects: [
        { type: 'Rect', left: 0, top: 0, width: 800, height: 1200, fill: '#fdf4ff' },
        { type: 'IText', left: 400, top: 200, text: 'NEW\nCOLLECTION', fontSize: 100, fill: '#701a75', textAlign: 'center', originX: 'center', fontFamily: 'Serif' },
        { type: 'Rect', left: 100, top: 400, width: 600, height: 600, fill: '#fae8ff', rx: 300, ry: 300 }
      ]
    }
  },
  {
    id: 'soc-2',
    name: 'YouTube Tech Thumbnail',
    category: 'Social Media',
    thumbnail: '#020617',
    data: {
      version: '6.0.0',
      objects: [
        { type: 'Rect', left: 0, top: 0, width: 800, height: 1200, fill: '#020617' },
        { type: 'IText', left: 50, top: 100, text: 'M4 CHIP\nREVIEW', fontSize: 110, fill: '#ffffff', fontWeight: 'bold' },
        { type: 'Rect', left: 50, top: 350, width: 700, height: 400, fill: '#1e293b', rx: 20, ry: 20 }
      ]
    }
  },

  // --- MARKETING ---
  {
    id: 'mkt-1',
    name: 'Mega Sale Poster',
    category: 'Marketing',
    thumbnail: '#ef4444',
    data: {
      version: '6.0.0',
      objects: [
        { type: 'Rect', left: 0, top: 0, width: 800, height: 1200, fill: '#ef4444' },
        { type: 'IText', left: 400, top: 150, text: 'BIG SALE', fontSize: 130, fill: '#ffffff', originX: 'center', fontWeight: 'bold', charSpacing: 100 },
        { type: 'IText', left: 400, top: 300, text: 'UP TO 70% OFF', fontSize: 40, fill: '#fef08a', originX: 'center' }
      ]
    }
  },

  // --- BUSINESS ---
  {
    id: 'biz-1',
    name: 'Modern Resume',
    category: 'Business',
    thumbnail: '#ffffff',
    data: {
      version: '6.0.0',
      objects: [
        { type: 'Rect', left: 0, top: 0, width: 800, height: 1200, fill: '#ffffff' },
        { type: 'Rect', left: 0, top: 0, width: 250, height: 1200, fill: '#f1f5f9' },
        { type: 'IText', left: 300, top: 80, text: 'JOHN DOE', fontSize: 60, fill: '#0f172a', fontWeight: 'bold' },
        { type: 'IText', left: 300, top: 150, text: 'PRODUCT DESIGNER', fontSize: 20, fill: '#64748b' }
      ]
    }
  },

  // --- EVENTS ---
  {
    id: 'evt-1',
    name: 'Music Concert',
    category: 'Events',
    thumbnail: '#000000',
    data: {
      version: '6.0.0',
      objects: [
        { type: 'Rect', left: 0, top: 0, width: 800, height: 1200, fill: '#000000' },
        { type: 'IText', left: 400, top: 200, text: 'LIVE\nMUSIC', fontSize: 120, fill: '#22d3ee', textAlign: 'center', originX: 'center' },
        { type: 'IText', left: 400, top: 1000, text: 'DECEMBER 24 | 9 PM', fontSize: 30, fill: '#ffffff', originX: 'center' }
      ]
    }
  },

  // --- SEASONAL ---
  {
    id: 'sea-1',
    name: 'Diwali Wishes',
    category: 'Seasonal',
    thumbnail: '#450a0a',
    data: {
      version: '6.0.0',
      objects: [
        { type: 'Rect', left: 0, top: 0, width: 800, height: 1200, fill: '#450a0a' },
        { type: 'IText', left: 400, top: 200, text: 'HAPPY\nDIWALI', fontSize: 100, fill: '#facc15', textAlign: 'center', originX: 'center', fontFamily: 'Serif' },
        { type: 'IText', left: 400, top: 350, text: 'Festival of Lights', fontSize: 30, fill: '#ffffff', originX: 'center' }
      ]
    }
  },

  // --- E-COMMERCE ---
  {
    id: 'eco-1',
    name: 'New Arrival',
    category: 'E-commerce',
    thumbnail: '#18181b',
    data: {
      version: '6.0.0',
      objects: [
        { type: 'Rect', left: 0, top: 0, width: 800, height: 1200, fill: '#18181b' },
        { type: 'IText', left: 50, top: 80, text: 'NEW ARRIVAL', fontSize: 40, fill: '#fbbf24', charSpacing: 200 },
        { type: 'Rect', left: 50, top: 150, width: 700, height: 700, fill: '#27272a', rx: 20, ry: 20 }
      ]
    }
  }
];
