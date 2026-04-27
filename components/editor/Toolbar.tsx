'use client';

import { useHistoryStore, useUIStore, useSelectionStore, useCanvasStore } from '@/store/useEditorStore';
import { cn } from '@/utils/cn';
import Button from '@/components/ui/Button';
import {
  MousePointer2,
  Type,
  Image as ImageIcon,
  Square,
  Circle,
  Triangle,
  Undo2,
  Redo2,
  Download,
  Trash2,
  Copy,
  ZoomIn,
  ZoomOut,
  LayoutTemplate,
} from 'lucide-react';
import type { ToolType, ExportOptions } from '@/types/editor.types';
import { useState } from 'react';
import Modal from '@/components/ui/Modal';
import ImageUploader from './ImageUploader';

interface ToolbarProps {
  onAddText: () => void;
  onAddShape: (shape: 'rectangle' | 'circle' | 'triangle') => void;
  onDelete: () => void;
  onDuplicate: () => void;
  onUndo: () => void;
  onRedo: () => void;
  onExport: (opts: ExportOptions) => void;
  onAddImage: (file: File) => void;
  onSaveTemplate: (name: string) => void;
}

const TOOLS: { id: ToolType; icon: React.ReactNode; label: string }[] = [
  { id: 'select', icon: <MousePointer2 size={16} />, label: 'Select' },
  { id: 'text', icon: <Type size={16} />, label: 'Text' },
  { id: 'image', icon: <ImageIcon size={16} />, label: 'Image' },
  { id: 'rectangle', icon: <Square size={16} />, label: 'Rectangle' },
  { id: 'circle', icon: <Circle size={16} />, label: 'Circle' },
  { id: 'triangle', icon: <Triangle size={16} />, label: 'Triangle' },
];

function Divider() {
  return <div className="w-px h-5 bg-white/10 mx-1" />;
}

export default function Toolbar({
  onAddText,
  onAddShape,
  onDelete,
  onDuplicate,
  onUndo,
  onRedo,
  onExport,
  onAddImage,
  onSaveTemplate,
}: ToolbarProps) {
  const { activeTool, setActiveTool } = useUIStore();
  const { zoom, setZoom } = useCanvasStore();
  const { canUndo, canRedo } = useHistoryStore();
  const { activeObjectId } = useSelectionStore();

  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [imageModalOpen, setImageModalOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState<'png' | 'jpg'>('png');
  const [exportQuality, setExportQuality] = useState(1);
  const [exportScale, setExportScale] = useState(2);

  const handleToolClick = (id: ToolType) => {
    setActiveTool(id);
    if (id === 'text') onAddText();
    if (id === 'rectangle') onAddShape('rectangle');
    if (id === 'circle') onAddShape('circle');
    if (id === 'triangle') onAddShape('triangle');
    if (id === 'image') setImageModalOpen(true);
  };

  const hasSelection = !!activeObjectId;

  return (
    <>
      <header className="h-14 bg-[#0f0f1a] border-b border-white/[0.06] flex items-center px-3 gap-1 shrink-0 overflow-x-auto">
        <div className="flex items-center gap-2 mr-4 shrink-0">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center">
            <span className="text-white font-bold text-xs">P</span>
          </div>
          <span className="text-white text-sm font-semibold hidden sm:block">PosterGen Pro</span>
        </div>

        <Divider />

        {TOOLS.map((tool) => (
          <button
            key={tool.id}
            title={tool.label}
            onClick={() => handleToolClick(tool.id)}
            className={cn(
              'h-8 px-3 rounded-lg flex items-center gap-2 text-xs font-medium transition-all shrink-0',
              activeTool === tool.id
                ? 'bg-violet-600 text-white shadow-lg shadow-violet-900/40'
                : 'text-slate-400 hover:bg-white/10 hover:text-white'
            )}
          >
            {tool.icon}
            <span className="hidden lg:block">{tool.label}</span>
          </button>
        ))}

        <Divider />

        <button
          title="Undo (Ctrl+Z)"
          onClick={onUndo}
          disabled={!canUndo}
          className="h-8 w-8 flex items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        >
          <Undo2 size={15} />
        </button>
        <button
          title="Redo (Ctrl+Y)"
          onClick={onRedo}
          disabled={!canRedo}
          className="h-8 w-8 flex items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        >
          <Redo2 size={15} />
        </button>

        <Divider />

        <button title="Duplicate (Ctrl+D)" onClick={onDuplicate} disabled={!hasSelection} className="h-8 w-8 flex items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all">
          <Copy size={15} />
        </button>
        <button title="Delete (Del)" onClick={onDelete} disabled={!hasSelection} className="h-8 w-8 flex items-center justify-center rounded-lg text-slate-400 hover:bg-red-500/20 hover:text-red-400 disabled:opacity-30 disabled:cursor-not-allowed transition-all">
          <Trash2 size={15} />
        </button>

        <Divider />

        <button onClick={() => setZoom(Math.max(10, zoom - 10))} className="h-8 w-8 flex items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-white transition-all">
          <ZoomOut size={15} />
        </button>
        <span className="text-xs text-slate-400 min-w-[40px] text-center">{zoom}%</span>
        <button onClick={() => setZoom(Math.min(300, zoom + 10))} className="h-8 w-8 flex items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-white transition-all">
          <ZoomIn size={15} />
        </button>

        <div className="flex-1" />

        <Button
          variant="ghost"
          size="sm"
          icon={<LayoutTemplate size={14} />}
          onClick={() => {
            const name = prompt('Enter template name:', 'My Custom Template');
            if (name) onSaveTemplate(name);
          }}
        >
          Save Template
        </Button>

        <Button
          variant="primary"
          size="sm"
          icon={<Download size={14} />}
          onClick={() => setExportModalOpen(true)}
        >
          Export
        </Button>
      </header>

      <Modal open={imageModalOpen} onClose={() => setImageModalOpen(false)} title="Add Image">
        <ImageUploader
          onUpload={(file) => {
            onAddImage(file);
            setImageModalOpen(false);
          }}
        />
      </Modal>

      <Modal open={exportModalOpen} onClose={() => setExportModalOpen(false)} title="Export Design">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Format</span>
            <div className="flex gap-2">
              {(['png', 'jpg'] as const).map((fmt) => (
                <button
                  key={fmt}
                  onClick={() => setExportFormat(fmt)}
                  className={cn(
                    'flex-1 py-2 rounded-lg text-sm font-medium border transition-all uppercase',
                    exportFormat === fmt
                      ? 'bg-violet-600 border-violet-500 text-white'
                      : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                  )}
                >
                  {fmt}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
              Scale — {exportScale}×
            </span>
            <div className="flex gap-2">
              {[1, 2, 3].map((s) => (
                <button
                  key={s}
                  onClick={() => setExportScale(s)}
                  className={cn(
                    'flex-1 py-2 rounded-lg text-sm font-medium border transition-all',
                    exportScale === s
                      ? 'bg-violet-600 border-violet-500 text-white'
                      : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                  )}
                >
                  {s}×
                </button>
              ))}
            </div>
          </div>

          <Button
            variant="primary"
            icon={<Download size={14} />}
            fullWidth
            onClick={() => {
              onExport({ format: exportFormat, quality: exportQuality, multiplier: exportScale });
              setExportModalOpen(false);
            }}
          >
            Download {exportFormat.toUpperCase()}
          </Button>
        </div>
      </Modal>
    </>
  );
}
