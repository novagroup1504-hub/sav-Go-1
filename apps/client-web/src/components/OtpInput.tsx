'use client';

import { useRef, useState, KeyboardEvent, ClipboardEvent } from 'react';
import { cn } from '@/lib/utils';

interface Props {
  length?: number;
  onComplete: (code: string) => void;
  disabled?: boolean;
  error?: boolean;
}

export function OtpInput({ length = 4, onComplete, disabled, error }: Props) {
  const [values, setValues] = useState<string[]>(Array(length).fill(''));
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  const focus = (i: number) => inputs.current[i]?.focus();

  const handleChange = (index: number, val: string) => {
    const digit = val.replace(/\D/g, '').slice(-1);
    const next = [...values];
    next[index] = digit;
    setValues(next);
    if (digit && index < length - 1) focus(index + 1);
    if (next.every((v) => v !== '')) onComplete(next.join(''));
  };

  const handleKey = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      if (values[index]) {
        const next = [...values];
        next[index] = '';
        setValues(next);
      } else if (index > 0) {
        focus(index - 1);
      }
    }
    if (e.key === 'ArrowLeft' && index > 0) focus(index - 1);
    if (e.key === 'ArrowRight' && index < length - 1) focus(index + 1);
  };

  const handlePaste = (e: ClipboardEvent) => {
    e.preventDefault();
    const text = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length);
    const next = Array(length).fill('');
    text.split('').forEach((c, i) => { next[i] = c; });
    setValues(next);
    if (text.length === length) onComplete(next.join(''));
    else focus(text.length);
  };

  return (
    <div className="flex gap-3 justify-center">
      {values.map((val, i) => (
        <input
          key={i}
          ref={(el) => { inputs.current[i] = el; }}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={val}
          disabled={disabled}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKey(i, e)}
          onPaste={handlePaste}
          onFocus={(e) => e.target.select()}
          className={cn(
            'w-14 h-16 text-center text-2xl font-bold rounded-2xl border-2',
            'bg-sav-surface text-sav-text outline-none transition-colors duration-150',
            'disabled:opacity-50',
            val ? 'border-sav-gold text-sav-gold' : 'border-sav-border',
            error && !val ? 'border-red-500' : '',
            'focus:border-sav-gold focus:ring-2 focus:ring-sav-gold/20'
          )}
        />
      ))}
    </div>
  );
}
