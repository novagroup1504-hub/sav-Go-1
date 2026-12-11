'use client';

import { usePathname } from 'next/navigation';
import { Home, Package, Bell, User } from 'lucide-react';
import { cn } from '@/lib/utils';

const TABS = [
  { href: '/client', label: 'Accueil', icon: Home },
  { href: '/client/commandes', label: 'Commandes', icon: Package },
  { href: '/client/notifications', label: 'Alertes', icon: Bell },
  { href: '/client/profil', label: 'Profil', icon: User },
];

export function BottomNavClient() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-sav-surface border-t border-sav-border">
      <div className="flex w-full" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
        {TABS.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || (href !== '/client' && pathname.startsWith(href));
          return (
            <a
              key={href}
              href={href}
              className={cn(
                'flex-1 flex flex-col items-center justify-center gap-1 py-3 transition-colors',
                active ? 'text-sav-gold' : 'text-sav-text-muted'
              )}
              style={{ textDecoration: 'none' }}
            >
              <Icon size={22} strokeWidth={active ? 2.2 : 1.8} />
              <span className={cn('text-xs', active ? 'font-semibold' : 'font-normal')}>
                {label}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
