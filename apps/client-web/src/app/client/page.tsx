'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus, MapPin, Clock, ChevronRight, Package, History, Star, Bike } from 'lucide-react';
import { getUser, type MockUser } from '@/lib/mock-auth';
import { ClientHomeSkeleton } from '@/components/Skeleton';

const mockRecentOrders = [
  { id: 'cmd-003', reference: 'SAV-20261210-0051', from: 'Marché Central', to: 'Cité CADOS', status: 'delivered', statusLabel: 'Livrée', price: 1500, date: '10 déc.' },
  { id: 'cmd-002', reference: 'SAV-20261208-0047', from: 'Gare Routière', to: 'Quartier Résidentiel', status: 'delivered', statusLabel: 'Livrée', price: 2000, date: '08 déc.' },
  { id: 'cmd-001', reference: 'SAV-20261204-0038', from: 'Super U', to: 'Village Zéo', status: 'delivered', statusLabel: 'Livrée', price: 1000, date: '04 déc.' },
];

export default function ClientHomePage() {
  const [user, setUser] = useState<MockUser | null>(null);

  useEffect(() => {
    const u = getUser();
    if (!u || u.role !== 'client') { window.location.href = '/connexion'; return; }
    setUser(u);
  }, []);

  if (!user) return <ClientHomeSkeleton />;

  const greeting = new Date().getHours() < 12 ? 'Bonjour' : new Date().getHours() < 18 ? 'Bon après-midi' : 'Bonsoir';

  return (
    <main className="flex-1 flex flex-col bg-sav-bg min-h-dvh">

      {/* ── Header ── */}
      <div className="px-5 pt-12 pb-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-sav-gold/15 border border-sav-gold/30 flex items-center justify-center">
              <Bike size={24} className="text-sav-gold" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-sav-gold tracking-wider leading-none">SAV GO</h1>
              <p className="text-[9px] text-sav-text-muted tracking-[2.5px] uppercase mt-0.5">Livraison express</p>
            </div>
          </div>
          <Link href="/client/notifications" className="w-10 h-10 rounded-full bg-sav-surface border border-sav-border flex items-center justify-center relative">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#8a8a9a" strokeWidth="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-sav-gold border-2 border-sav-bg" />
          </Link>
        </div>

        {/* Greeting */}
        <h2 className="text-xl font-bold text-sav-text">{greeting}, {user.prenom}</h2>
        <p className="text-sm text-sav-text-muted mt-1">Que souhaitez-vous envoyer aujourd&apos;hui ?</p>
      </div>

      {/* ── CTA Commander ── */}
      <div className="px-5 mb-6">
        <Link href="/client/commander" className="flex items-center gap-4 bg-gradient-to-r from-sav-gold to-[#b8942f] rounded-2xl p-5 active:scale-[0.98] transition-transform" style={{ textDecoration: 'none' }}>
          <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shrink-0">
            <Plus size={28} className="text-sav-bg" strokeWidth={2.5} />
          </div>
          <div>
            <p className="text-sav-bg font-bold text-lg leading-tight">Nouvelle livraison</p>
            <p className="text-sav-bg/70 text-xs mt-0.5">Envoyez un colis partout à Duékoué</p>
          </div>
          <ChevronRight size={22} className="text-sav-bg/50 ml-auto shrink-0" />
        </Link>
      </div>

      {/* ── Raccourcis ── */}
      <div className="px-5 mb-6">
        <div className="grid grid-cols-3 gap-3">
          <Link href="/client/commandes" className="flex flex-col items-center gap-2 bg-sav-surface border border-sav-border rounded-2xl p-4 active:scale-95 transition-transform" style={{ textDecoration: 'none' }}>
            <div className="w-10 h-10 rounded-xl bg-sav-gold/10 border border-sav-gold/20 flex items-center justify-center">
              <History size={20} className="text-sav-gold" />
            </div>
            <span className="text-xs text-sav-text-secondary font-medium">Historique</span>
          </Link>
          <Link href="/client/suivi/cmd-001" className="flex flex-col items-center gap-2 bg-sav-surface border border-sav-border rounded-2xl p-4 active:scale-95 transition-transform" style={{ textDecoration: 'none' }}>
            <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center">
              <MapPin size={20} className="text-green-400" />
            </div>
            <span className="text-xs text-sav-text-secondary font-medium">Suivre</span>
          </Link>
          <Link href="/client/profil" className="flex flex-col items-center gap-2 bg-sav-surface border border-sav-border rounded-2xl p-4 active:scale-95 transition-transform" style={{ textDecoration: 'none' }}>
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
              <Star size={20} className="text-blue-400" />
            </div>
            <span className="text-xs text-sav-text-secondary font-medium">Mon profil</span>
          </Link>
        </div>
      </div>

      {/* ── Tarif indicatif ── */}
      <div className="px-5 mb-6">
        <div className="flex items-center gap-4 bg-sav-gold/5 border border-sav-gold/15 rounded-2xl p-4">
          <div className="w-10 h-10 rounded-xl bg-sav-gold/10 border border-sav-gold/20 flex items-center justify-center shrink-0">
            <Package size={20} className="text-sav-gold" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-sav-text">Tarif de base</p>
            <p className="text-xs text-sav-text-muted mt-0.5">A partir de 500 FCFA + 150 F/km</p>
          </div>
          <p className="text-sav-gold font-black text-lg">500F</p>
        </div>
      </div>

      {/* ── Dernières livraisons ── */}
      <div className="px-5 flex-1">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-sav-text">Dernières livraisons</h3>
          <Link href="/client/commandes" className="text-xs text-sav-gold font-medium">Tout voir</Link>
        </div>
        <div className="space-y-2.5">
          {mockRecentOrders.map((order) => (
            <Link key={order.id} href={`/client/commandes/${order.id}`} className="flex items-center gap-3 bg-sav-surface border border-sav-border rounded-xl p-3.5 active:scale-[0.98] transition-transform" style={{ textDecoration: 'none' }}>
              <div className="w-9 h-9 rounded-lg bg-green-500/10 flex items-center justify-center shrink-0">
                <Package size={16} className="text-green-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-medium text-sav-text truncate">{order.from} → {order.to}</p>
                  <span className="text-sav-gold font-bold text-sm shrink-0">{order.price.toLocaleString()}F</span>
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs text-green-400 font-medium">{order.statusLabel}</span>
                  <span className="text-xs text-sav-text-muted">{order.date}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Spacer bottom nav */}
      <div className="h-24" />
    </main>
  );
}
