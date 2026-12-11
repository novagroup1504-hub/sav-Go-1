'use client';

import Link from 'next/link';
import { CheckCircle2, XCircle, Truck, Clock, Package } from 'lucide-react';

const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string; icon: React.ReactNode }> = {
  delivered:  { label: 'Livrée',    color: 'text-green-400',  bg: 'bg-green-500/15',  icon: <CheckCircle2 size={16} className="text-green-400" /> },
  en_route:   { label: 'En route',  color: 'text-sav-gold',   bg: 'bg-sav-gold/15',   icon: <Truck size={16} className="text-sav-gold" /> },
  cancelled:  { label: 'Annulée',   color: 'text-red-400',    bg: 'bg-red-500/15',    icon: <XCircle size={16} className="text-red-400" /> },
  pending:    { label: 'En attente',color: 'text-amber-400',  bg: 'bg-amber-500/15',  icon: <Clock size={16} className="text-amber-400" /> },
};

const mockOrders = [
  { id: 'cmd-001', reference: 'SAV-20261204-0042', status: 'en_route',  pickup: 'Marché Central',      delivery: 'Cité CADOS',          price: 1500, date: '04 déc. 2026 · 11:30' },
  { id: 'cmd-002', reference: 'SAV-20261204-0038', status: 'delivered', pickup: 'Super U',              delivery: 'Quartier Résidentiel', price: 1000, date: '04 déc. 2026 · 09:12' },
  { id: 'cmd-003', reference: 'SAV-20261203-0021', status: 'delivered', pickup: 'Pharmacie Centrale',   delivery: 'Centre Ville',         price: 2000, date: '03 déc. 2026 · 14:30' },
  { id: 'cmd-004', reference: 'SAV-20261203-0014', status: 'cancelled', pickup: 'Gare Routière',        delivery: 'Village Zéo',          price: 2500, date: '03 déc. 2026 · 10:05' },
  { id: 'cmd-005', reference: 'SAV-20261202-0033', status: 'delivered', pickup: 'Hôpital Général',      delivery: 'Mosquée Centrale',      price: 1000, date: '02 déc. 2026 · 16:20' },
  { id: 'cmd-006', reference: 'SAV-20261201-0019', status: 'delivered', pickup: 'Centre Ville',         delivery: 'Cité CADOS',           price: 500,  date: '01 déc. 2026 · 08:45' },
];

export default function CommandesPage() {
  const totalDepense = mockOrders.filter(o => o.status === 'delivered').reduce((s, o) => s + o.price, 0);
  const totalLivre = mockOrders.filter(o => o.status === 'delivered').length;

  return (
    <main className="flex-1 flex flex-col">
      <div className="px-5 pt-14 pb-5 border-b border-sav-border">
        <h1 className="text-xl font-bold text-sav-text">Mes commandes</h1>
        <p className="text-sav-text-muted text-xs mt-0.5">{mockOrders.length} commandes au total</p>
      </div>

      {/* Stats rapides */}
      <div className="grid grid-cols-2 gap-3 px-5 py-4">
        <div className="bg-sav-surface border border-sav-border rounded-2xl p-3.5 text-center">
          <p className="text-2xl font-black text-sav-gold">{totalLivre}</p>
          <p className="text-xs text-sav-text-muted mt-0.5">Livrées</p>
        </div>
        <div className="bg-sav-surface border border-sav-border rounded-2xl p-3.5 text-center">
          <p className="text-2xl font-black text-sav-gold">{totalDepense.toLocaleString()}</p>
          <p className="text-xs text-sav-text-muted mt-0.5">FCFA dépensés</p>
        </div>
      </div>

      {/* Liste */}
      <div className="flex-1 overflow-y-auto px-5 pb-5 space-y-2.5">
        {mockOrders.map((order) => {
          const cfg = STATUS_CONFIG[order.status] ?? STATUS_CONFIG.pending;
          return (
            <Link key={order.id} href={`/client/commandes/${order.id}`}
              className="flex items-center gap-3 bg-sav-surface border border-sav-border rounded-xl p-3.5 active:scale-[0.98] transition-transform">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${cfg.bg}`}>
                {cfg.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-sav-text-muted font-mono">{order.reference}</p>
                <p className="text-sm text-sav-text font-medium truncate mt-0.5">
                  {order.pickup} → {order.delivery}
                </p>
                <p className="text-xs text-sav-text-muted mt-0.5">{order.date}</p>
              </div>
              <div className="text-right shrink-0 space-y-1">
                <p className="text-sm font-bold text-sav-text">{order.price.toLocaleString()} F</p>
                <span className={`text-xs font-medium ${cfg.color}`}>{cfg.label}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
