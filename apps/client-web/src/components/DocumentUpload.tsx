'use client';

import { useRef, useState } from 'react';
import { Upload, CheckCircle, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Props {
  label: string;
  hint?: string;
  required?: boolean;
  value: File | null;
  onChange: (file: File | null) => void;
}

export function DocumentUpload({ label, hint, required, value, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFile = (file: File) => {
    onChange(file);
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(null);
    setPreview(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-1">
        <span className="label-sav mb-0">{label}</span>
        {required && <span className="text-sav-gold text-sm">*</span>}
      </div>
      {hint && <p className="text-xs text-sav-text-muted">{hint}</p>}

      <div
        className={cn('upload-zone', value && 'upload-zone-filled')}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleChange}
        />

        {preview ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={preview}
              alt="Aperçu document"
              className="max-h-32 max-w-full rounded-xl object-contain"
            />
            <div className="flex items-center gap-4 mt-1">
              <span className="flex items-center gap-1.5 text-green-400 text-xs font-medium">
                <CheckCircle size={13} />
                Document ajouté
              </span>
              <button
                type="button"
                className="flex items-center gap-1 text-sav-text-muted text-xs hover:text-red-400 transition-colors"
                onClick={handleRemove}
              >
                <X size={13} />
                Supprimer
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="w-12 h-12 rounded-full bg-sav-surface-2 border border-sav-border flex items-center justify-center">
              <Upload size={22} className="text-sav-gold" />
            </div>
            <p className="text-sav-text-secondary text-sm font-medium">
              Appuyez pour prendre une photo
            </p>
            <p className="text-sav-text-muted text-xs">ou choisir depuis la galerie</p>
          </>
        )}
      </div>
    </div>
  );
}
