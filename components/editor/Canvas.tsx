'use client';

import { useEffect, useRef } from 'react';
import { useCanvas } from '@/hooks/useCanvas';
import { useCanvasStore } from '@/store/useEditorStore';
import { cn } from '@/utils/cn';

const CANVAS_ID = 'poster-canvas';

interface CanvasProps {
  className?: string;
}

export default function Canvas({ className }: CanvasProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { canvasSize, zoom } = useCanvasStore();

  const canvasApi = useCanvas(CANVAS_ID);

  useEffect(() => {
    (window as any).__canvasApi = canvasApi;
  }, [canvasApi]);

  const scaledW = canvasSize.width * (zoom / 100);
  const scaledH = canvasSize.height * (zoom / 100);

  return (
    <div
      className={cn(
        'flex-1 overflow-auto bg-[#0b0b14] flex items-center justify-center relative',
        className
      )}
      style={{
        backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.035) 1px, transparent 1px)`,
        backgroundSize: '24px 24px',
      }}
    >
      <div
        ref={wrapperRef}
        className="relative shadow-[0_0_100px_rgba(0,0,0,0.8)] rounded-sm bg-white"
        style={{ width: scaledW, height: scaledH }}
      >
        <canvas id={CANVAS_ID} />
      </div>
    </div>
  );
}

export { CANVAS_ID };
