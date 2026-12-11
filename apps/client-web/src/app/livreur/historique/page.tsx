'use client';

import { CheckCircle2, XCircle } from 'lucide-react';

const missions = [
  { id: 'm1', ref: 'SAV-20261204-0049', pickup: 'Marché Central',    delivery: 'Cité CADOS',          price: 2000, status: 'delivered', date: 'Aujourd\'hui 11:30', km: '4.2' },
  { id: 'm2', ref: 'SAV-20261204-0038', pickup: 'Super U',           delivery: 'Quartier Résidentiel', price: 1000, status: 'delivered', date: 'Aujourd\'hui 09:12', km: '1.8' },
  { id: 'm3', ref: 'SAV-20261204-0031', pickup: 'Gare Routière',     delivery: 'Centre Ville',         price: 500,  status: 'delivered', date: 'Aujourd\'hui 07:45', km: '0.9' },
  { id: 'm4', ref: 'SAV-20261203-0021', pickup: 'Pharmacie Centrale',delivery: 'Hôpital Général',      price: 1500, status: 'delivered', date: 'Hier 15:20', km: '3.1' },
  { id: 'm5', ref: 'SAV-20261203-0014', pickup: 'Centre Ville',      delivery: 'Village Zéo',          price: 2500, status: 'failed',    date: 'Hier 10:05', km: '5.1' },
  { id: 'm6', ref: 'SAV-20261202-0033', pickup: 'Hôpital Général',   delivery: 'Mosquée Centrale',     price: 1000, status: 'delivered', date: '02/12 · 16:20', km: '2.3' },
];

export default function HistoriquePage() {
  const totalGains = missions.filter(m => m.status === 'delivered').reduce((s, m) => s + m.price, 0);
  const totalLivrees = missions.filter(m => m.status === 'delivered').length;

  return (
    <main className="flex-1 flex flex-col">
      <div className="px-5 pt-14 pb-5 border-b border-sav-border">
        <h1 className="text-xl font-bold text-sav-text">Mes missions</h1>
        <p className="text-sav-text-muted text-xs mt-0.5">{missions.length} missions au total</p>
      </div>

      {/* Résumé */}
      <div className="grid grid-cols-2 gap-3 px-5 py-4">
        <div className="bg-sav-surface border border-sav-border rounded-2xl p-3.5 text-center">
          <p className="text-2xl font-black text-sav-gold">{totalLivrees}</p>
          <p className="text-xs text-sav-text-muted">Livrées</p>
        </div>
        <div className="bg-sav-surface border border-sav-border rounded-2xl p-3.5 text-center">
          <p className="text-2xl font-black text-sav-gold">{totalGains.toLocaleString()}</p>
          <p className="text-xs text-sav-text-muted">FCFA gagnés</p>
        </div>
      </div>

      {/* Liste */}
      <div className="flex-1 overflow-y-auto px-5 pb-5 space-y-2.5">
        {missions.map((m) => (
          <div key={m.id} className="flex items-center gap-3 bg-sav-surface border border-sav-border rounded-xl p-3.5">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
              m.status === 'delivered' ? 'bg-green-500/15' : 'bg-red-500/15'
            }`}>
              {m.status === 'delivered'
                ? <CheckCircle2 size={18} className="text-green-400" />
                : <XCircle size={18} className="text-red-400" />
              }
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-sav-text-muted font-mono">{m.ref}</p>
              <p className="text-sm text-sav-text font-medium truncate mt-0.5">
                {m.pickup} → {m.delivery}
              </p>
              <p className="text-xs text-sav-text-muted mt-0.5">{m.date} · {m.km} km</p>
            </div>
            <div className="text-right shrink-0">
              <p className={`text-sm font-bold ${m.status === 'delivered' ? 'text-sav-gold' : 'text-sav-text-muted line-through'}`}>
                {m.price.toLocaleString()} F
              </p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
