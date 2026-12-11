'use client';

import { Bell, Search, RefreshCw } from 'lucide-react';
import { formatDate } from '@/lib/utils';

interface HeaderProps {
  title: string;
  subtitle?: string;
}

export function Header({ title, subtitle }: HeaderProps) {
  const now = new Date();

  return (
    <header className="sticky top-0 z-40 bg-sav-bg/95 backdrop-blur border-b border-sav-border px-6 py-3 flex items-center gap-4">
      {/* Titre */}
      <div className="flex-1">
        <h1 className="text-lg font-semibold text-sav-text">{title}</h1>
        {subtitle && <p className="text-xs text-sav-text-secondary">{subtitle}</p>}
      </div>

      {/* Date/heure */}
      <span className="text-xs text-sav-text-muted hidden md:block">
        {formatDate(now)}
      </span>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <button className="p-2 rounded-md hover:bg-sav-surface-2 text-sav-text-secondary hover:text-sav-text transition-colors" title="Rafraîchir">
          <RefreshCw size={16} />
        </button>
        <button className="relative p-2 rounded-md hover:bg-sav-surface-2 text-sav-text-secondary hover:text-sav-text transition-colors" title="Notifications">
          <Bell size={16} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-sav-gold rounded-full" />
        </button>
      </div>
    </header>
  );
}
