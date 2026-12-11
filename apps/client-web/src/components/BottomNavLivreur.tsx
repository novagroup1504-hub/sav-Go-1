'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { ClipboardList, Wallet, User } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type TabItem = {
  href: string;
  label: string;
  icon?: LucideIcon;
  logo?: boolean;
};

const TABS: TabItem[] = [
  { href: '/livreur', label: 'Accueil', logo: true },
  { href: '/livreur/historique', label: 'Missions', icon: ClipboardList },
  { href: '/livreur/gains', label: 'Gains', icon: Wallet },
  { href: '/livreur/profil', label: 'Profil', icon: User },
];

export function BottomNavLivreur() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50">
      <div
        className="bg-sav-surface/80 backdrop-blur-xl border-t border-white/[0.06]"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <div className="flex w-full">
          {TABS.map(({ href, label, icon: Icon, logo }) => {
            const active = pathname === href || (href !== '/livreur' && pathname.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
                className="flex-1 flex flex-col items-center justify-center gap-1 py-2.5 active:scale-90 transition-transform duration-150"
                style={{ textDecoration: 'none' }}
              >
                <div className="relative flex flex-col items-center">
                  {active && (
                    <span
                      className="absolute -top-1 w-1 h-1 rounded-full bg-sav-gold"
                      style={{ animation: 'nav-pill-in 0.3s cubic-bezier(0.34,1.56,0.64,1) both' }}
                    />
                  )}
                  {logo ? (
                    <img
                      src="/images/logo.png"
                      alt="Accueil"
                      className={`w-[22px] h-[22px] object-contain transition-all duration-200 ${
                        active ? 'scale-110 brightness-100' : 'brightness-[0.35]'
                      }`}
                      style={{ mixBlendMode: 'screen' }}
                    />
                  ) : Icon ? (
                    <Icon
                      size={22}
                      strokeWidth={active ? 2.5 : 1.6}
                      className={`transition-all duration-200 ${
                        active ? 'text-sav-gold scale-110' : 'text-[#4a4a4a]'
                      }`}
                    />
                  ) : null}
                </div>
                <span
                  className={`text-[10px] transition-colors duration-200 ${
                    active ? 'text-sav-gold font-semibold' : 'text-[#4a4a4a] font-normal'
                  }`}
                >
                  {label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
