'use client';

import { TrendingUp } from 'lucide-react';

const weekly = [
  { day: 'Lun', missions: 4, gains: 6500 },
  { day: 'Mar', missions: 6, gains: 9000 },
  { day: 'Mer', missions: 5, gains: 7500 },
  { day: 'Jeu', missions: 7, gains: 11500 },
  { day: 'Ven', missions: 8, gains: 13000 },
  { day: 'Sam', missions: 3, gains: 5000 },
  { day: 'Auj', missions: 3, gains: 3500 },
];

const maxGains = Math.max(...weekly.map(d => d.gains));

export default function GainsPage() {
  const totalWeek = weekly.reduce((s, d) => s + d.gains, 0);
  const totalMissions = weekly.reduce((s, d) => s + d.missions, 0);
  const todayGains = weekly[weekly.length - 1].gains;

  return (
    <main className="flex-1 flex flex-col">
      <div className="px-5 pt-14 pb-5 border-b border-sav-border">
        <h1 className="text-xl font-bold text-sav-text">Mes gains</h1>
        <p className="text-sav-text-muted text-xs mt-0.5">Cette semaine</p>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
        {/* KPIs */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-sav-gold/5 border border-sav-gold/30 rounded-2xl p-4 text-center">
            <p className="text-xs text-sav-text-muted uppercase tracking-wider mb-1">Aujourd&apos;hui</p>
            <p className="text-2xl font-black text-sav-gold">{todayGains.toLocaleString()}</p>
            <p className="text-xs text-sav-text-muted">FCFA</p>
          </div>
          <div className="bg-sav-surface border border-sav-border rounded-2xl p-4 text-center">
            <p className="text-xs text-sav-text-muted uppercase tracking-wider mb-1">Cette semaine</p>
            <p className="text-2xl font-black text-sav-gold">{totalWeek.toLocaleString()}</p>
            <p className="text-xs text-sav-text-muted">FCFA</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-sav-surface border border-sav-border rounded-2xl p-4 text-center">
            <p className="text-xs text-sav-text-muted uppercase tracking-wider mb-1">Ce mois</p>
            <p className="text-2xl font-black text-sav-gold">67 000</p>
            <p className="text-xs text-sav-text-muted">FCFA</p>
          </div>
          <div className="bg-sav-surface border border-sav-border rounded-2xl p-4 text-center">
            <p className="text-xs text-sav-text-muted uppercase tracking-wider mb-1">Missions</p>
            <p className="text-2xl font-black text-sav-gold">{totalMissions}</p>
            <p className="text-xs text-sav-text-muted">cette semaine</p>
          </div>
        </div>

        {/* Graphique barres */}
        <div className="bg-sav-surface border border-sav-border rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp size={16} className="text-sav-gold" />
            <h2 className="text-sm font-semibold text-sav-text">Gains journaliers</h2>
          </div>
          <div className="flex items-end gap-2 h-28">
            {weekly.map((d, i) => {
              const h = Math.round((d.gains / maxGains) * 100);
              const isToday = i === weekly.length - 1;
              return (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-1.5">
                  <div className="w-full flex items-end justify-center" style={{ height: '100%' }}>
                    <div
                      className={`w-full rounded-t-lg transition-all ${isToday ? 'bg-sav-gold' : 'bg-sav-gold/30'}`}
                      style={{ height: `${h}%`, minHeight: 4 }}
                    />
                  </div>
                  <span className={`text-xs ${isToday ? 'text-sav-gold font-bold' : 'text-sav-text-muted'}`}>
                    {d.day}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="flex justify-between mt-3 pt-3 border-t border-sav-border text-xs text-sav-text-muted">
            <span>{weekly[0].gains.toLocaleString()} FCFA</span>
            <span>Max: {maxGains.toLocaleString()} FCFA</span>
          </div>
        </div>

        {/* Détails par jour */}
        <div className="bg-sav-surface border border-sav-border rounded-2xl overflow-hidden">
          <div className="px-4 py-3 border-b border-sav-border">
            <h2 className="text-sm font-semibold text-sav-text">Détail par jour</h2>
          </div>
          <div className="divide-y divide-sav-border">
            {[...weekly].reverse().map((d) => (
              <div key={d.day} className="flex items-center justify-between px-4 py-3">
                <div>
                  <p className="text-sm font-medium text-sav-text">{d.day}</p>
                  <p className="text-xs text-sav-text-muted">{d.missions} mission{d.missions > 1 ? 's' : ''}</p>
                </div>
                <p className="text-sm font-bold text-sav-gold">{d.gains.toLocaleString()} FCFA</p>
              </div>
            ))}
          </div>
        </div>

        {/* Note */}
        <div className="bg-sav-surface border border-sav-border rounded-xl p-3.5">
          <p className="text-xs text-sav-text-muted leading-relaxed">
            Les gains sont collectés en espèces à chaque livraison. Un récapitulatif mensuel est disponible sur demande.
          </p>
        </div>
      </div>
    </main>
  );
}
