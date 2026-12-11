import { Header } from '@/components/layout/Header';
import { BarChart3, Download } from 'lucide-react';
import { formatFCFA } from '@/lib/utils';

export default function ReportsPage() {
  const weeklyData = [
    { day: 'Lun', orders: 8, revenue: 12000 },
    { day: 'Mar', orders: 12, revenue: 18500 },
    { day: 'Mer', orders: 6, revenue: 9000 },
    { day: 'Jeu', orders: 15, revenue: 23500 },
    { day: 'Ven', orders: 11, revenue: 17000 },
    { day: 'Sam', orders: 9, revenue: 14000 },
    { day: 'Dim', orders: 7, revenue: 10500 },
  ];
  const maxOrders = Math.max(...weeklyData.map((d) => d.orders));

  return (
    <>
      <Header title="Rapports" subtitle="Analyses et statistiques" />
      <div className="flex-1 p-6 space-y-6">
        {/* Exports */}
        <div className="flex gap-3">
          <button className="btn-outline flex items-center gap-2 text-sm"><Download size={14} /> Export CSV courses</button>
          <button className="btn-outline flex items-center gap-2 text-sm"><Download size={14} /> Export PDF paiements</button>
          <button className="btn-outline flex items-center gap-2 text-sm"><Download size={14} /> Export gains livreurs</button>
        </div>

        {/* Graphique barres */}
        <div className="card-sav">
          <div className="px-4 py-3 border-b border-sav-border flex items-center gap-2">
            <BarChart3 size={15} className="text-sav-gold" />
            <h2 className="text-sm font-semibold text-sav-text">Courses par jour — semaine en cours</h2>
          </div>
          <div className="p-6">
            <div className="flex items-end gap-4 h-40">
              {weeklyData.map((d) => (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-2">
                  <span className="text-xs text-sav-text-muted">{d.orders}</span>
                  <div
                    className="w-full bg-sav-gold/80 rounded-t"
                    style={{ height: `${(d.orders / maxOrders) * 100}%`, minHeight: 4 }}
                  />
                  <span className="text-xs text-sav-text-muted">{d.day}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tableau récapitulatif */}
        <div className="card-sav overflow-hidden">
          <div className="px-4 py-3 border-b border-sav-border">
            <h2 className="text-sm font-semibold text-sav-text">Récapitulatif journalier</h2>
          </div>
          <table className="w-full">
            <thead>
              <tr className="border-b border-sav-border">
                {['Jour', 'Courses', 'CA', 'Panier moyen'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-medium text-sav-text-muted uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-sav-border">
              {weeklyData.map((d) => (
                <tr key={d.day} className="hover:bg-sav-surface-2">
                  <td className="px-4 py-3 text-sm text-sav-text">{d.day}</td>
                  <td className="px-4 py-3 text-sm text-sav-text">{d.orders}</td>
                  <td className="px-4 py-3 text-sm font-semibold text-sav-gold">{formatFCFA(d.revenue)}</td>
                  <td className="px-4 py-3 text-sm text-sav-text-secondary">{formatFCFA(Math.round(d.revenue / d.orders))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
