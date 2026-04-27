'use client';

import { useCanvasStore, useSelectionStore, useUIStore } from '@/store/useEditorStore';
import { CANVAS_PRESETS } from '@/types/editor.types';
import { ZOOM_LEVELS } from '@/utils/constants';
import { cn } from '@/utils/cn';
import ColorPicker from './ColorPicker';
import TextEditor from './TextEditor';
import ImageUploader from './ImageUploader';
import { POSTER_TEMPLATES, Template as BlueprintTemplate } from '@/utils/templates';
import { PRO_TEMPLATES, Template as ProTemplate } from '@/lib/editor/templates/library';
import { AIStyle } from '@/lib/editor/plugins/ai-module';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/lib/db';
import {
  Layers,
  Type,
  Image as ImageIcon,
  Palette,
  Settings2,
  ChevronsUpDown,
  RotateCcw,
  MoveVertical,
  Sparkles,
  Zap,
  LayoutTemplate,
  Check,
} from 'lucide-react';
import { useState } from 'react';
import Button from '../ui/Button';

interface SidebarProps {
  onUpdateObject: (props: Record<string, any>) => void;
  onAddImage: (file: File) => void;
  onGenerateAI: (prompt: string, style: AIStyle) => Promise<void>;
  onApplyTemplate: (template: Template) => void;
}

type Tab = 'magic' | 'templates' | 'element' | 'canvas';

const AI_STYLES: { id: AIStyle; label: string; icon: string }[] = [
  { id: 'modern', label: 'Modern', icon: '🏙️' },
  { id: 'minimalist', label: 'Minimalist', icon: '⚪' },
  { id: 'cyberpunk', label: 'Cyberpunk', icon: '🧬' },
  { id: 'retro', label: 'Retro', icon: '📻' },
  { id: 'editorial', label: 'Editorial', icon: '📖' },
  { id: 'vibrant', label: 'Vibrant', icon: '🌈' },
];

function SectionHeader({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 text-xs font-semibold text-slate-300 uppercase tracking-wider mb-3">
      {icon}
      {children}
    </div>
  );
}

function Divider() {
  return <div className="border-t border-white/[0.06] my-4" />;
}

function Label({ children }: { children: React.ReactNode }) {
  return <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">{children}</span>;
}

export default function Sidebar({ onUpdateObject, onAddImage, onGenerateAI, onApplyTemplate }: SidebarProps) {
  const { canvasSize, setCanvasSize, backgroundColor, setBackgroundColor, zoom, setZoom } = useCanvasStore();
  const { activeObjectProps } = useSelectionStore();

  const userTemplates = useLiveQuery(() => db.userTemplates.toArray());

  const [tab, setTab] = useState<Tab>('magic');
  const [aiPrompt, setAiPrompt] = useState('');
  const [selectedStyle, setSelectedStyle] = useState<AIStyle>('modern');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleAiGenerate = async () => {
    if (!aiPrompt.trim()) return;
    setIsGenerating(true);
    try {
      await onGenerateAI(aiPrompt, selectedStyle);
    } finally {
      setIsGenerating(false);
    }
  };

  const hasObject = !!activeObjectProps.type;
  const objType = activeObjectProps.type;

  return (
    <aside className="w-80 bg-[#13131f] border-l border-white/[0.06] flex flex-col overflow-hidden transition-all">
      <div className="flex border-b border-white/[0.06] overflow-x-auto no-scrollbar">
        {([
          { id: 'magic', icon: <Sparkles size={14} />, label: 'Magic' },
          { id: 'templates', icon: <LayoutTemplate size={14} />, label: 'Presets' },
          { id: 'element', icon: <Layers size={14} />, label: 'Edit' },
          { id: 'canvas', icon: <Settings2 size={14} />, label: 'Canvas' },
        ] as const).map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              'flex-1 flex items-center justify-center gap-1.5 py-3 px-2 text-[11px] font-medium transition-all whitespace-nowrap',
              tab === t.id
                ? 'text-violet-400 border-b-2 border-violet-500'
                : 'text-slate-500 hover:text-slate-300'
            )}
          >
            {t.icon}
            {t.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-4 scrollbar-thin">
        {tab === 'magic' && (
          <div className="flex flex-col gap-6">
            <div className="p-4 rounded-xl bg-gradient-to-br from-violet-600/10 to-cyan-600/10 border border-violet-500/20 shadow-inner">
              <SectionHeader icon={<Sparkles size={13} className="text-violet-400" />}>
                AI Design Lab
              </SectionHeader>
              
              <textarea
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="Describe your vision..."
                className="w-full h-24 bg-[#0f0f1a] border border-white/10 rounded-lg p-3 text-xs text-white placeholder:text-slate-600 outline-none focus:border-violet-500 transition-all resize-none mb-4"
              />

              <Label>Aesthetic Style</Label>
              <div className="grid grid-cols-3 gap-1.5 mt-2 mb-4">
                {AI_STYLES.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedStyle(s.id)}
                    className={cn(
                      'flex flex-col items-center justify-center py-2 rounded-lg border text-[10px] transition-all gap-1',
                      selectedStyle === s.id
                        ? 'bg-violet-600/20 border-violet-500/50 text-white'
                        : 'bg-white/5 border-white/5 text-slate-500 hover:border-white/10 hover:text-slate-300'
                    )}
                  >
                    <span>{s.icon}</span>
                    <span className="font-medium whitespace-nowrap overflow-hidden text-ellipsis w-full px-1">{s.label}</span>
                  </button>
                ))}
              </div>

              <Button
                variant="primary"
                fullWidth
                icon={<Zap size={14} />}
                disabled={!aiPrompt.trim() || isGenerating}
                onClick={handleAiGenerate}
              >
                {isGenerating ? 'Designing...' : 'Generate Design'}
              </Button>
            </div>

            <div className="flex flex-col gap-3">
              <Label>Quick Prompts</Label>
              {[
                "Modern coffee shop opening poster",
                "Cyberpunk game tourney banner",
                "Luxury real estate weekend sale",
                "Minimalist organic skin care ad"
              ].map(p => (
                <button
                  key={p}
                  onClick={() => setAiPrompt(p)}
                  className="text-left text-[11px] text-slate-500 hover:text-violet-400 transition-colors"
                >
                  • {p}
                </button>
              ))}
            </div>
          </div>
        )}

        {tab === 'templates' && (
          <div className="flex flex-col gap-6">
            {userTemplates && userTemplates.length > 0 && (
              <div>
                <SectionHeader icon={<LayoutTemplate size={12} className="text-cyan-400" />}>My Saved Templates</SectionHeader>
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {userTemplates.map(template => (
                    <button
                      key={template.id}
                      onClick={() => onApplyTemplate(template as any)}
                      className="group relative aspect-[2/3] rounded-lg overflow-hidden border border-cyan-500/30 hover:border-cyan-500 transition-all bg-[#0f0f1a]"
                    >
                      {template.thumbnail ? (
                        <img src={template.thumbnail} alt={template.name} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
                      ) : (
                        <div className="absolute inset-0 bg-cyan-900/20" />
                      )}
                      <div className="absolute inset-0 flex flex-col items-center justify-end p-2 bg-gradient-to-t from-black/80 to-transparent">
                        <span className="text-[9px] font-bold text-white uppercase">
                          {template.name}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
            {(['Social Media', 'Marketing', 'E-commerce', 'Events', 'Business', 'Education', 'Seasonal', 'Personal'] as const).map(cat => (
              <div key={cat}>
                <SectionHeader icon={<LayoutTemplate size={12} />}>{cat}</SectionHeader>
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {POSTER_TEMPLATES.filter(t => (t as any).category === cat).map(template => (
                    <button
                      key={template.id}
                      onClick={() => onApplyTemplate(template as any)}
                      className="group relative aspect-[2/3] rounded-lg overflow-hidden border border-white/10 hover:border-white/30 transition-all bg-[#0f0f1a]"
                    >
                      <div 
                        className="absolute inset-0 opacity-20" 
                        style={{ backgroundColor: template.thumbnail }} 
                      />
                      <div className="absolute inset-0 flex flex-col items-center justify-center p-2 text-center gap-1">
                        <span className="text-[10px] font-semibold text-white/50 group-hover:text-white uppercase tracking-tighter">
                          {template.name}
                        </span>
                      </div>
                    </button>
                  ))}
                  {PRO_TEMPLATES.filter(t => t.category === cat).map(template => (
                    <button
                      key={template.id}
                      onClick={() => onApplyTemplate(template)}
                      className="group relative aspect-[2/3] rounded-lg overflow-hidden border border-violet-500/30 hover:border-violet-500 transition-all bg-[#0f0f1a] shadow-lg shadow-violet-900/10"
                    >
                      <div 
                        className="absolute inset-0 opacity-40 bg-gradient-to-br from-violet-600/20 to-transparent" 
                        style={{ backgroundColor: template.thumbnail }} 
                      />
                      <div className="absolute inset-0 flex flex-col items-center justify-center p-2 text-center gap-1">
                        <span className="text-[10px] font-bold text-violet-100 group-hover:text-white uppercase">
                          {template.name}
                        </span>
                        <div className="mt-1 px-1.5 py-0.5 rounded bg-violet-600 text-[8px] font-bold text-white uppercase tracking-tighter">Pro</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'element' && (
          <div>
            {!hasObject ? (
              <div className="flex flex-col items-center justify-center py-10 text-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center">
                  <Layers size={20} className="text-slate-500" />
                </div>
                <p className="text-xs text-slate-500 px-4">Select an element on the canvas to edit its properties</p>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs bg-violet-600/20 text-violet-400 border border-violet-500/30 px-2.5 py-1 rounded-full font-medium capitalize">
                    {objType}
                  </span>
                </div>

                <SectionHeader icon={<MoveVertical size={12} />}>Transform</SectionHeader>
                <div className="grid grid-cols-2 gap-2 mb-4">
                  {[
                    { label: 'X', key: 'left' },
                    { label: 'Y', key: 'top' },
                    { label: 'W', key: 'width' },
                    { label: 'H', key: 'height' },
                  ].map(({ label, key }) => (
                    <div key={key} className="flex flex-col gap-1">
                      <Label>{label}</Label>
                      <input
                        type="number"
                        value={Math.round(activeObjectProps[key] ?? 0)}
                        onChange={(e) => onUpdateObject({ [key]: Number(e.target.value) })}
                        className="w-full bg-white/5 border border-white/10 text-xs text-white rounded-lg px-2 py-1.5 outline-none focus:border-violet-500"
                      />
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-1 mb-3">
                  <Label>Rotation — {Math.round(activeObjectProps.angle ?? 0)}°</Label>
                  <input
                    type="range"
                    min={-180}
                    max={180}
                    value={activeObjectProps.angle ?? 0}
                    onChange={(e) => onUpdateObject({ angle: Number(e.target.value) })}
                    className="w-full accent-violet-500"
                  />
                </div>

                <Divider />

                {(objType === 'i-text' || objType === 'textbox' || objType === 'text') ? (
                  <>
                    <SectionHeader icon={<Type size={12} />}>Typography</SectionHeader>
                    <TextEditor onUpdate={onUpdateObject} />
                  </>
                ) : (
                  <>
                    {objType !== 'image' && (
                      <>
                        <SectionHeader icon={<Palette size={12} />}>Fill</SectionHeader>
                        <ColorPicker
                          color={activeObjectProps.fill || '#7c3aed'}
                          onChange={(c) => onUpdateObject({ fill: c })}
                        />
                        <Divider />
                      </>
                    )}

                    <div className="flex flex-col gap-1">
                      <Label>Opacity — {Math.round((activeObjectProps.opacity ?? 1) * 100)}%</Label>
                      <input
                        type="range"
                        min={0}
                        max={1}
                        step={0.01}
                        value={activeObjectProps.opacity ?? 1}
                        onChange={(e) => update({ opacity: Number(e.target.value) })}
                        className="w-full accent-violet-500"
                      />
                    </div>
                  </>
                )}
              </>
            )}
          </div>
        )}

        {tab === 'canvas' && (
          <div className="flex flex-col gap-5">
            <div>
              <SectionHeader icon={<ChevronsUpDown size={12} />}>Canvas Size</SectionHeader>
              <div className="flex flex-col gap-1.5">
                {CANVAS_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    onClick={() => setCanvasSize(preset)}
                    className={cn(
                      'w-full text-left px-3 py-2 rounded-lg text-xs transition-all border',
                      canvasSize.label === preset.label
                        ? 'bg-violet-600/20 border-violet-500/40 text-violet-300'
                        : 'bg-white/5 border-white/5 text-slate-400 hover:text-white hover:bg-white/10'
                    )}
                  >
                    <span className="font-medium">{preset.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <SectionHeader icon={<Palette size={12} />}>Background</SectionHeader>
              <ColorPicker color={backgroundColor} onChange={setBackgroundColor} />
            </div>

            <div>
              <SectionHeader icon={<RotateCcw size={12} />}>Zoom — {zoom}%</SectionHeader>
              <div className="flex gap-1.5 flex-wrap mb-2">
                {ZOOM_LEVELS.map((z) => (
                  <Button
                    key={z}
                    size="xs"
                    variant={zoom === z ? 'primary' : 'ghost'}
                    onClick={() => setZoom(z)}
                  >
                    {z}%
                  </Button>
                ))}
              </div>
              <input
                type="range"
                min={10}
                max={300}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="w-full accent-violet-500"
              />
            </div>

            <Divider />

            <div>
              <SectionHeader icon={<ImageIcon size={12} />}>Manual Assets</SectionHeader>
              <ImageUploader onUpload={onAddImage} />
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}

function Plus({ size, className }: { size: number; className?: string }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}
