'use client';

import { useRef } from 'react';
import { Upload, ImagePlus } from 'lucide-react';
import Button from '@/components/ui/Button';

interface ImageUploaderProps {
  onUpload: (file: File) => void;
}

export default function ImageUploader({ onUpload }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    const file = files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return;
    onUpload(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    handleFiles(e.dataTransfer.files);
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Drop zone */}
      <div
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onClick={() => inputRef.current?.click()}
        className="relative border-2 border-dashed border-white/15 hover:border-violet-500/60 transition-colors rounded-xl p-6 flex flex-col items-center gap-3 cursor-pointer group"
      >
        <div className="w-10 h-10 rounded-xl bg-violet-600/20 flex items-center justify-center group-hover:bg-violet-600/30 transition-colors">
          <Upload size={18} className="text-violet-400" />
        </div>
        <div className="text-center">
          <p className="text-xs font-medium text-slate-300">Drop an image here</p>
          <p className="text-xs text-slate-500 mt-0.5">PNG, JPG, GIF, WEBP</p>
        </div>
      </div>

      <Button
        variant="secondary"
        icon={<ImagePlus size={14} />}
        onClick={() => inputRef.current?.click()}
        fullWidth
      >
        Browse files
      </Button>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />
    </div>
  );
}
