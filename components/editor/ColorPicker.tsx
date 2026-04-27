'use client';

import { HexColorPicker, HexColorInput } from 'react-colorful';
import { PRESET_COLORS } from '@/utils/constants';
import { cn } from '@/utils/cn';

interface ColorPickerProps {
  color: string;
  onChange: (color: string) => void;
  label?: string;
  className?: string;
}

export default function ColorPicker({ color, onChange, label, className }: ColorPickerProps) {
  return (
    <div className={cn('flex flex-col gap-3', className)}>
      {label && <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">{label}</span>}

      {/* Gradient picker */}
      <div className="w-full [&_.react-colorful]:w-full [&_.react-colorful]:rounded-xl [&_.react-colorful__saturation]:rounded-t-xl [&_.react-colorful__last-control]:rounded-b-xl">
        <HexColorPicker color={color} onChange={onChange} />
      </div>

      {/* Hex input */}
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-md border border-white/20 shrink-0" style={{ backgroundColor: color }} />
        <div className="flex items-center bg-white/5 border border-white/10 rounded-lg overflow-hidden flex-1">
          <span className="pl-2.5 text-slate-500 text-xs font-mono">#</span>
          <HexColorInput
            color={color}
            onChange={onChange}
            prefixed={false}
            className="bg-transparent text-white text-xs font-mono px-1 py-2 outline-none w-full uppercase"
          />
        </div>
      </div>

      {/* Preset swatches */}
      <div className="grid grid-cols-8 gap-1">
        {PRESET_COLORS.map((c) => (
          <button
            key={c}
            title={c}
            onClick={() => onChange(c)}
            className={cn(
              'w-6 h-6 rounded-md border-2 transition-all hover:scale-110 active:scale-95',
              color.toLowerCase() === c.toLowerCase()
                ? 'border-violet-400 scale-110 shadow-lg shadow-violet-900/50'
                : 'border-transparent'
            )}
            style={{ backgroundColor: c }}
          />
        ))}
      </div>
    </div>
  );
}
