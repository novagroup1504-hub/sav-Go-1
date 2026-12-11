'use client';

import { useState } from 'react';
import { Search, Filter, Plus } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { OrderStatusBadge } from '@/components/shared/StatusBadge';
import { EmptyState } from '@/components/shared/EmptyState';
import { formatFCFA, formatTimeAgo } from '@/lib/utils';
import { mockOrders } from '@/lib/mock-data';
import { ORDER_STATUS_LABELS, PAYMENT_METHOD_LABELS } from '@/lib/constants';

const ALL_STATUSES = ['', ...Object.keys(ORDER_STATUS_LABELS)];

export default function OrdersPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const filtered = mockOrders.filter((o) => {
    const matchSearch =
      !search ||
      o.reference.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.name.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.phone.includes(search);
    const matchStatus = !statusFilter || o.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <>
      <Header title="Commandes" subtitle={`${filtered.length} commande${filtered.length > 1 ? 's' : ''}`} />

      <div className="flex-1 p-6 space-y-4">
        {/* Filtres */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-sav-text-muted" />
            <input
              type="text"
              placeholder="Référence, client, téléphone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-sav w-full pl-9"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="input-sav w-full sm:w-56"
          >
            <option value="">Tous les statuts</option>
            {Object.entries(ORDER_STATUS_LABELS).map(([key, label]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
          <button className="btn-gold flex items-center gap-2 shrink-0">
            <Plus size={15} />
            Nouvelle commande
          </button>
        </div>

        {/* Table */}
        <div className="card-sav overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-sav-border">
                  {['Référence', 'Client', 'Adresse livraison', 'Livreur', 'Prix', 'Paiement', 'Statut', 'Créée'].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-medium text-sav-text-muted uppercase tracking-wider">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-sav-border">
                {filtered.map((order) => (
                  <tr
                    key={order.id}
                    className="hover:bg-sav-surface-2 transition-colors cursor-pointer"
                    onClick={() => window.location.href = `/orders/${order.id}`}
                  >
                    <td className="px-4 py-3">
                      <span className="font-mono text-xs text-sav-text-secondary">{order.reference}</span>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm text-sav-text font-medium">{order.customer.name}</p>
                      <p className="text-xs text-sav-text-muted">{order.customer.phone}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm text-sav-text max-w-[200px] truncate">{order.delivery_address}</p>
                      <p className="text-xs text-sav-text-muted">{order.estimated_distance_km} km</p>
                    </td>
                    <td className="px-4 py-3">
                      {order.courier ? (
                        <p className="text-sm text-sav-text">{order.courier.name}</p>
                      ) : (
                        <span className="text-xs text-amber-400">Non assigné</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm font-semibold text-sav-gold">{formatFCFA(order.price_fcfa)}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs ${order.is_paid ? 'text-green-400' : 'text-sav-text-muted'}`}>
                        {PAYMENT_METHOD_LABELS[order.payment_method]}
                        {' · '}{order.is_paid ? '✓ Payée' : 'En attente'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <OrderStatusBadge status={order.status} />
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs text-sav-text-muted">{formatTimeAgo(order.created_at)}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filtered.length === 0 && (
            <EmptyState
              icon="📦"
              title="Aucune commande trouvée"
              description="Modifiez vos filtres pour voir plus de résultats."
            />
          )}
        </div>

        {/* Pagination placeholder */}
        <div className="flex items-center justify-between text-xs text-sav-text-muted">
          <span>{filtered.length} résultat{filtered.length > 1 ? 's' : ''}</span>
          <div className="flex gap-2">
            <button className="btn-outline px-3 py-1 text-xs disabled:opacity-30" disabled>Précédent</button>
            <button className="btn-outline px-3 py-1 text-xs disabled:opacity-30" disabled>Suivant</button>
          </div>
        </div>
      </div>
    </>
  );
}
