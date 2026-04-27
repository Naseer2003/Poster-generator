'use client';

import { useSelectionStore } from '@/store/useEditorStore';
import { FONT_FAMILIES, FONT_SIZES } from '@/utils/constants';
import ColorPicker from './ColorPicker';
import { cn } from '@/utils/cn';
import {
  Bold, Italic, Underline, Strikethrough,
  AlignLeft, AlignCenter, AlignRight, AlignJustify,
} from 'lucide-react';

interface TextEditorProps {
  onUpdate: (props: Record<string, any>) => void;
}

type Align = 'left' | 'center' | 'right' | 'justify';

const ALIGN_OPTIONS: { value: Align; icon: React.ReactNode }[] = [
  { value: 'left', icon: <AlignLeft size={13} /> },
  { value: 'center', icon: <AlignCenter size={13} /> },
  { value: 'right', icon: <AlignRight size={13} /> },
  { value: 'justify', icon: <AlignJustify size={13} /> },
];

function Label({ children }: { children: React.ReactNode }) {
  return <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">{children}</span>;
}

function Row({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('flex flex-col gap-2', className)}>{children}</div>;
}

export default function TextEditor({ onUpdate }: TextEditorProps) {
  const { activeObjectProps } = useSelectionStore();

  const p = (key: string) => activeObjectProps[key];
  const update = (k: string, v: any) => onUpdate({ [k]: v });

  return (
    <div className="flex flex-col gap-4 text-white">
      <Row>
        <Label>Font</Label>
        <select
          value={p('fontFamily') || 'Inter'}
          onChange={(e) => update('fontFamily', e.target.value)}
          className="w-full bg-white/5 border border-white/10 text-sm text-white rounded-lg px-3 py-2 outline-none focus:border-violet-500 transition-colors"
        >
          {FONT_FAMILIES.map((f) => (
            <option key={f} value={f} style={{ fontFamily: f }} className="bg-[#1e1e2e]">
              {f}
            </option>
          ))}
        </select>
      </Row>

      <Row>
        <Label>Size</Label>
        <div className="flex gap-2 items-center">
          <input
            type="number"
            min={6}
            max={500}
            value={p('fontSize') || 32}
            onChange={(e) => update('fontSize', Number(e.target.value))}
            className="flex-1 bg-white/5 border border-white/10 text-sm text-white rounded-lg px-3 py-2 outline-none focus:border-violet-500"
          />
        </div>
      </Row>

      <Row>
        <Label>Style</Label>
        <div className="flex gap-1.5">
          {[
            { key: 'fontWeight', onVal: 'bold', offVal: 'normal', icon: <Bold size={13} />, title: 'Bold' },
            { key: 'fontStyle', onVal: 'italic', offVal: 'normal', icon: <Italic size={13} />, title: 'Italic' },
            { key: 'underline', onVal: true, offVal: false, icon: <Underline size={13} />, title: 'Underline' },
            { key: 'linethrough', onVal: true, offVal: false, icon: <Strikethrough size={13} />, title: 'Strikethrough' },
          ].map(({ key, onVal, offVal, icon, title }) => {
            const active = p(key) === onVal;
            return (
              <button
                key={key}
                title={title}
                onClick={() => update(key, active ? offVal : onVal)}
                className={cn(
                  'flex-1 h-8 flex items-center justify-center rounded-lg border transition-all',
                  active
                    ? 'bg-violet-600 border-violet-500 text-white'
                    : 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:bg-white/10'
                )}
              >
                {icon}
              </button>
            );
          })}
        </div>
      </Row>

      <Row>
        <Label>Alignment</Label>
        <div className="flex gap-1.5">
          {ALIGN_OPTIONS.map(({ value, icon }) => (
            <button
              key={value}
              onClick={() => update('textAlign', value)}
              className={cn(
                'flex-1 h-8 flex items-center justify-center rounded-lg border transition-all',
                p('textAlign') === value
                  ? 'bg-violet-600 border-violet-500 text-white'
                  : 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:bg-white/10'
              )}
            >
              {icon}
            </button>
          ))}
        </div>
      </Row>

      <Row>
        <ColorPicker
          label="Text Color"
          color={p('fill') || '#ffffff'}
          onChange={(c) => update('fill', c)}
        />
      </Row>

      <Row>
        <Label>Opacity — {Math.round((p('opacity') ?? 1) * 100)}%</Label>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={p('opacity') ?? 1}
          onChange={(e) => update('opacity', Number(e.target.value))}
          className="w-full accent-violet-500"
        />
      </Row>
    </div>
  );
}
