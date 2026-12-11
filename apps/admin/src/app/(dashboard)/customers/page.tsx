import { Search } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { formatFCFA, formatDateShort } from '@/lib/utils';

const mockCustomers = [
  { id: '1', name: 'Koné Fatima', phone: '+225 07 00 11 22', total_orders: 8, total_spent: 12500, status: 'active', created_at: '2026-10-15' },
  { id: '2', name: 'Bamba Seydou', phone: '+225 05 11 22 33', total_orders: 3, total_spent: 4500, status: 'active', created_at: '2026-11-01' },
  { id: '3', name: 'Coulibaly Aminata', phone: '+225 01 23 45 67', total_orders: 15, total_spent: 23000, status: 'active', created_at: '2026-09-20' },
  { id: '4', name: 'Ouattara Jean', phone: '+225 07 44 55 66', total_orders: 1, total_spent: 2500, status: 'active', created_at: '2026-12-01' },
  { id: '5', name: 'Yao Marie', phone: '+225 07 12 34 56', total_orders: 5, total_spent: 7000, status: 'suspended', created_at: '2026-10-05' },
];

export default function CustomersPage() {
  return (
    <>
      <Header title="Clients" subtitle={`${mockCustomers.length} clients inscrits`} />
      <div className="flex-1 p-6 space-y-4">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-sav-text-muted" />
            <input type="text" placeholder="Nom, téléphone..." className="input-sav w-full pl-9" />
          </div>
        </div>
        <div className="card-sav overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-sav-border">
                  {['Client', 'Téléphone', 'Commandes', 'Total dépensé', 'Statut', 'Inscrit le', 'Actions'].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-medium text-sav-text-muted uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-sav-border">
                {mockCustomers.map((c) => (
                  <tr key={c.id} className="hover:bg-sav-surface-2">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-sav-gold/20 rounded-full flex items-center justify-center text-xs text-sav-gold font-bold">
                          {c.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                        </div>
                        <span className="text-sm font-medium text-sav-text">{c.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-sav-text-secondary">{c.phone}</td>
                    <td className="px-4 py-3 text-sm text-sav-text">{c.total_orders}</td>
                    <td className="px-4 py-3 text-sm font-semibold text-sav-gold">{formatFCFA(c.total_spent)}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-medium ${c.status === 'active' ? 'text-green-400' : 'text-red-400'}`}>
                        {c.status === 'active' ? 'Actif' : 'Suspendu'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-sav-text-muted">{formatDateShort(c.created_at)}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button className="text-xs text-sav-gold hover:underline">Voir</button>
                        <button className={`text-xs ${c.status === 'active' ? 'text-red-400' : 'text-green-400'} hover:underline`}>
                          {c.status === 'active' ? 'Suspendre' : 'Réactiver'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
