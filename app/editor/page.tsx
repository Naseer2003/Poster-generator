'use client';

import { useCallback, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Toolbar from '@/components/editor/Toolbar';
import Sidebar from '@/components/editor/Sidebar';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';
import { ExportOptions } from '@/types/editor.types';

const Canvas = dynamic(() => import('@/components/editor/Canvas'), { ssr: false });

type CanvasApi = {
  addText: () => void;
  addImage: (file: File) => void;
  addShape: (shape: 'rectangle' | 'circle' | 'triangle') => void;
  deleteActiveObject: () => void;
  updateActiveObject: (props: Record<string, any>) => void;
  duplicateActiveObject: () => void;
  undo: () => void;
  redo: () => void;
  exportImage: (opts: ExportOptions) => void;
  generateAI: (prompt: string, style: any) => Promise<void>;
  applyTemplate: (template: any) => void;
};

function getApi(): CanvasApi | null {
  if (typeof window === 'undefined') return null;
  return (window as any).__canvasApi ?? null;
}

export default function EditorPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const api = useCallback(
    <K extends keyof CanvasApi>(method: K): CanvasApi[K] => {
      return ((...args: any[]) => {
        const a = getApi();
        if (!a) return;
        return (a[method] as any)(...args);
      }) as CanvasApi[K];
    },
    []
  );

  // Register Pro Keyboard Shortcuts
  useKeyboardShortcuts([
    { key: 'z', ctrl: true, action: api('undo') },
    { key: 'y', ctrl: true, action: api('redo') },
    { key: 'Delete', action: api('deleteActiveObject') },
    { key: 'Backspace', action: api('deleteActiveObject') },
    { key: 'd', ctrl: true, action: api('duplicateActiveObject') },
  ]);

  return (
    <div className="flex flex-col h-screen bg-[#0f0f1a] text-white overflow-hidden">
      <Toolbar
        onAddText={api('addText')}
        onAddShape={api('addShape')}
        onDelete={api('deleteActiveObject')}
        onDuplicate={api('duplicateActiveObject')}
        onUndo={api('undo')}
        onRedo={api('redo')}
        onExport={api('exportImage')}
        onAddImage={api('addImage')}
        onSaveTemplate={api('saveAsTemplate')}
      />

      <div className="flex flex-1 overflow-hidden">
        {mounted && <Canvas />}
        <Sidebar
          onUpdateObject={api('updateActiveObject')}
          onAddImage={api('addImage')}
          onGenerateAI={api('generateAI')}
          onApplyTemplate={api('applyTemplate')}
        />
      </div>
    </div>
  );
}
