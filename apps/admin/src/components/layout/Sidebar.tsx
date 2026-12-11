'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Package, Zap, Bike, Users, CreditCard,
  Tag, BarChart3, AlertCircle, Settings, Shield, LogOut,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const ICONS: Record<string, LucideIcon> = {
  LayoutDashboard, Package, Zap, Bike, Users, CreditCard,
  Tag, BarChart3, AlertCircle, Settings, Shield,
};

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Tableau de bord', icon: 'LayoutDashboard' },
  { href: '/orders', label: 'Commandes', icon: 'Package' },
  { href: '/dispatch', label: 'Dispatch', icon: 'Zap' },
  { href: '/couriers', label: 'Livreurs', icon: 'Bike' },
  { href: '/customers', label: 'Clients', icon: 'Users' },
  { href: '/payments', label: 'Paiements', icon: 'CreditCard' },
  { href: '/pricing', label: 'Tarification', icon: 'Tag' },
  { href: '/reports', label: 'Rapports', icon: 'BarChart3' },
  { href: '/claims', label: 'Réclamations', icon: 'AlertCircle' },
  { href: '/settings', label: 'Paramètres', icon: 'Settings' },
  { href: '/audit', label: 'Audit', icon: 'Shield' },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-50 w-60 bg-sav-surface border-r border-sav-border flex flex-col">
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-sav-border">
        <div className="flex items-center justify-center w-9 h-9 bg-sav-gold/10 border border-sav-gold/30 rounded-xl">
          <span className="text-lg">🦁</span>
        </div>
        <div>
          <p className="text-sav-gold font-bold text-base leading-tight">SAV GO</p>
          <p className="text-sav-text-muted text-xs">Administration</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
        {NAV_ITEMS.map((item) => {
          const Icon = ICONS[item.icon];
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(isActive ? 'nav-item-active' : 'nav-item')}
            >
              <Icon size={17} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer sidebar */}
      <div className="border-t border-sav-border px-2 py-3 space-y-0.5">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-7 h-7 bg-sav-gold/20 rounded-full flex items-center justify-center text-xs text-sav-gold font-bold">
            AD
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-sav-text truncate">Administrateur</p>
            <p className="text-xs text-sav-text-muted truncate">admin@savgo.ci</p>
          </div>
        </div>
        <button className="nav-item w-full text-left text-red-400 hover:text-red-300 hover:bg-red-500/10">
          <LogOut size={17} />
          <span>Déconnexion</span>
        </button>
      </div>
    </aside>
  );
}
