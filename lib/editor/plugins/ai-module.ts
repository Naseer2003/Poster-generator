import { 
  Canvas, 
  FabricImage, 
  IText, 
  Gradient, 
  FabricObject 
} from 'fabric';
import { Command } from '../commands/core';
import { AddObjectCommand } from '../commands/objectCommands';

/* ================================================================ */
/* TYPES                                                            */
/* ================================================================ */

export interface AIPosterTheme {
  background: {
    type: 'color' | 'gradient';
    color?: string;
    colors?: string[];
  };
  elements: Array<{
    type: 'text' | 'image' | 'decoration';
    content?: string;
    fontSize?: number;
    color?: string;
    query?: string;
    x: number;
    y: number;
    width?: number;
  }>;
}

/* ================================================================ */
/* COMMANDS                                                         */
/* ================================================================ */

/**
 * A Pro-level command that handles a full AI layout generation.
 * This allows the user to undo the entire AI design in one go.
 */
export class GenerateAIDesignCommand implements Command {
  readonly name = 'AI Design Generation';
  private addedObjects: FabricObject[] = [];
  private originalBackground: any;

  constructor(private theme: AIPosterTheme) {}

  async execute(canvas: Canvas) {
    this.originalBackground = canvas.backgroundColor;
    canvas.clear();

    // 1. Handle Background
    if (this.theme.background.type === 'color') {
      canvas.set({ backgroundColor: this.theme.background.color || '#ffffff' });
    } else {
      const colors = this.theme.background.colors || ['#000', '#333'];
      canvas.set({
        backgroundColor: new Gradient({
          type: 'linear',
          coords: { x1: 0, y1: 0, x2: canvas.width, y2: canvas.height },
          colorStops: colors.map((c, i) => ({ offset: i / (colors.length - 1), color: c })),
        })
      });
    }

    // 2. Handle Elements
    for (const el of this.theme.elements) {
      try {
        if (el.type === 'text') {
          const text = new IText(el.content || '', {
            left: el.x,
            top: el.y,
            fontSize: el.fontSize || 40,
            fill: el.color || '#ffffff',
            fontFamily: 'Inter',
            fontWeight: 'bold'
          });
          canvas.add(text);
          this.addedObjects.push(text);
        } else if (el.type === 'image' && el.query) {
          const url = await fetchUnsplashImage(el.query);
          // CRITICAL: Set crossOrigin to anonymous to prevent 'Tainted Canvas' error during export
          const img = await FabricImage.fromURL(url, { crossOrigin: 'anonymous' });
          const scale = (el.width || 300) / img.width;
          img.set({ left: el.x, top: el.y, scaleX: scale, scaleY: scale });
          canvas.add(img);
          this.addedObjects.push(img);
        }
      } catch (err) {
        console.error('Failed to add AI element:', err);
      }
    }
    
    canvas.renderAll();
  }

  async undo(canvas: Canvas) {
    this.addedObjects.forEach(obj => canvas.remove(obj));
    canvas.set({ backgroundColor: this.originalBackground });
    canvas.renderAll();
  }
}

/* ================================================================ */
/* API HELPERS                                                      */
/* ================================================================ */

async function fetchUnsplashImage(query: string): Promise<string> {
  const key = process.env.NEXT_PUBLIC_UNSPLASH_KEY;
  const res = await fetch(`https://api.unsplash.com/photos/random?query=${encodeURIComponent(query)}&client_id=${key}`);
  const data = await res.json();
  return data.urls.regular;
}

export type AIStyle = 'modern' | 'minimalist' | 'cyberpunk' | 'retro' | 'editorial' | 'vibrant';

/**
 * Enhanced Gemini prompt builder with Style steering.
 */
export async function getGeminiDesign(userPrompt: string, style: AIStyle = 'modern'): Promise<AIPosterTheme> {
  const key = process.env.NEXT_PUBLIC_GEMINI_KEY;
  
  const styleInstructions: Record<AIStyle, string> = {
    modern: "Clean, professional, using Sans-serif fonts and high-contrast layouts.",
    minimalist: "Focus on whitespace, single accent color, and very subtle typography. 3 elements max.",
    cyberpunk: "Neon colors (pink, cyan, purple), dark backgrounds, glitched text aesthetics, and tech-heavy keywords for images.",
    retro: "Warm vintage colors (mustard, burnt orange), serif fonts, distressed or grainy vibes.",
    editorial: "Magazine-style layout, large elegant typography, centered imagery, high-fashion aesthetic.",
    vibrant: "Explosive colors, bold shapes, high energy, abstract backgrounds."
  };

  const prompt = `
    You are a professional poster designer. Return ONLY valid JSON.
    Context Style: ${styleInstructions[style]}
    
    Design a ${style} poster for: "${userPrompt}".
    
    Rules:
    - Max 6 elements. 
    - Include a background (gradient or color).
    - Coordinate space: 800px width x 1200px height.
    - Colors MUST match the ${style} aesthetic.
    
    JSON Format:
    {
      "background": { "type": "gradient", "colors": ["#hex1", "#hex2"] },
      "elements": [
        { "type": "text", "content": "HEADING", "fontSize": 80, "color": "#hex", "x": 100, "y": 150 },
        { "type": "image", "query": "photographic keywords", "x": 100, "y": 400, "width": 600 }
      ]
    }
  `;

  let attempts = 0;
  const maxRetries = 2;
  let res;

  while (attempts <= maxRetries) {
    res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${key}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
    });
    
    if (res.status === 503 && attempts < maxRetries) {
      attempts++;
      await new Promise(r => setTimeout(r, 1000 * attempts));
      continue;
    }
    break;
  }
  
  const data = await res!.json();

  if (data.error) {
    throw new Error(`Gemini API Error: ${data.error.message}`);
  }

  if (!data.candidates || data.candidates.length === 0) {
    // Check if it was a safety filter block
    const feedback = data.promptFeedback?.blockReason;
    if (feedback) {
      throw new Error(`AI Generation blocked: ${feedback}. Please try a different prompt.`);
    }
    throw new Error('AI failed to generate a design. Please try again.');
  }

  const rawText = data.candidates[0].content.parts[0].text;
  if (!rawText) {
    throw new Error('AI returned an empty design.');
  }

  const cleaned = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
  
  try {
    return JSON.parse(cleaned);
  } catch (e) {
    console.error('JSON Parse Error:', cleaned);
    throw new Error('AI generated an invalid design format. Please try again.');
  }
}
