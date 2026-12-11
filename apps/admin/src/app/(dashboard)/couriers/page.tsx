'use client';

import { useState } from 'react';
import { Search, Plus, Star, CheckCircle, XCircle, Clock } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { CourierStatusBadge } from '@/components/shared/StatusBadge';
import { EmptyState } from '@/components/shared/EmptyState';
import { formatDateShort } from '@/lib/utils';
import { mockCouriers } from '@/lib/mock-data';
import { COURIER_STATUS_LABELS } from '@/lib/constants';

export default function CouriersPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);

  const filtered = mockCouriers.filter((c) => {
    const matchSearch = !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.phone.includes(search);
    const matchStatus = !statusFilter || c.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const pendingCount = mockCouriers.filter((c) => c.status === 'pending_verification').length;

  return (
    <>
      <Header title="Livreurs" subtitle={`${mockCouriers.length} livreurs enregistrés`} />

      <div className="flex-1 p-6 space-y-4">
        {/* Alerte validation */}
        {pendingCount > 0 && (
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg px-4 py-3 flex items-center gap-3">
            <Clock size={16} className="text-amber-400 shrink-0" />
            <p className="text-amber-300 text-sm">
              {pendingCount} livreur{pendingCount > 1 ? 's' : ''} en attente de validation des documents
            </p>
          </div>
        )}

        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: 'Total', value: mockCouriers.length, color: 'text-sav-text' },
            { label: 'Actifs', value: mockCouriers.filter((c) => c.status === 'active').length, color: 'text-green-400' },
            { label: 'En ligne', value: mockCouriers.filter((c) => c.is_online).length, color: 'text-blue-400' },
            { label: 'En attente', value: pendingCount, color: 'text-amber-400' },
          ].map((s) => (
            <div key={s.label} className="card-sav px-4 py-3">
              <p className="text-xs text-sav-text-muted">{s.label}</p>
              <p className={`text-2xl font-bold mt-0.5 ${s.color}`}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Filtres */}
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-sav-text-muted" />
            <input
              type="text"
              placeholder="Nom, téléphone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-sav w-full pl-9"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="input-sav w-48"
          >
            <option value="">Tous les statuts</option>
            {Object.entries(COURIER_STATUS_LABELS).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
          <button
            onClick={() => setShowCreateModal(true)}
            className="btn-gold flex items-center gap-2 shrink-0"
          >
            <Plus size={15} />
            Ajouter un livreur
          </button>
        </div>

        {/* Table livreurs */}
        <div className="card-sav overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-sav-border">
                  {['Livreur', 'Statut', 'Disponibilité', 'Véhicule', 'Courses', 'Note', 'Inscrit le', 'Actions'].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-medium text-sav-text-muted uppercase tracking-wider">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-sav-border">
                {filtered.map((courier) => (
                  <tr key={courier.id} className="hover:bg-sav-surface-2 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <div className="w-9 h-9 bg-sav-gold/20 rounded-full flex items-center justify-center text-sm text-sav-gold font-bold">
                            {courier.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                          </div>
                          {courier.is_online && (
                            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-green-400 border-2 border-sav-surface" />
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-sav-text">{courier.name}</p>
                          <p className="text-xs text-sav-text-muted">{courier.phone}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <CourierStatusBadge status={courier.status} />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <span className={`w-2 h-2 rounded-full ${
                          !courier.is_online ? 'bg-gray-500' :
                          courier.is_available ? 'bg-green-400' : 'bg-amber-400'
                        }`} />
                        <span className="text-xs text-sav-text-secondary">
                          {!courier.is_online ? 'Hors ligne' : courier.is_available ? 'Disponible' : 'En mission'}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm text-sav-text">{courier.vehicle.brand} {courier.vehicle.model}</p>
                      <p className="text-xs text-sav-text-muted">{courier.vehicle.plate} · {courier.vehicle.color}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-sav-text">{courier.total_deliveries}</span>
                    </td>
                    <td className="px-4 py-3">
                      {courier.average_rating > 0 ? (
                        <span className="flex items-center gap-1 text-sm text-sav-text">
                          <Star size={13} className="text-sav-gold fill-sav-gold" />
                          {courier.average_rating}
                        </span>
                      ) : (
                        <span className="text-xs text-sav-text-muted">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs text-sav-text-muted">{formatDateShort(courier.created_at)}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        {courier.status === 'pending_verification' && (
                          <>
                            <button className="p-1 hover:bg-green-500/20 rounded text-green-400 hover:text-green-300" title="Valider">
                              <CheckCircle size={15} />
                            </button>
                            <button className="p-1 hover:bg-red-500/20 rounded text-red-400 hover:text-red-300" title="Refuser">
                              <XCircle size={15} />
                            </button>
                          </>
                        )}
                        {courier.status === 'active' && (
                          <button className="text-xs text-red-400 hover:text-red-300">Suspendre</button>
                        )}
                        {courier.status === 'suspended' && (
                          <button className="text-xs text-green-400 hover:text-green-300">Réactiver</button>
                        )}
                        <a href={`/couriers/${courier.id}`} className="text-xs text-sav-gold hover:underline">Voir</a>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <EmptyState icon="🏍" title="Aucun livreur trouvé" description="Modifiez les filtres ou ajoutez un livreur." />
          )}
        </div>

        {/* Modal créer livreur */}
        {showCreateModal && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
            <div className="card-sav w-full max-w-md">
              <div className="px-6 py-4 border-b border-sav-border flex items-center justify-between">
                <h3 className="text-base font-semibold text-sav-text">Ajouter un livreur</h3>
                <button onClick={() => setShowCreateModal(false)} className="text-sav-text-muted hover:text-sav-text text-xl leading-none">×</button>
              </div>
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-sav-text-secondary mb-1.5">Prénom</label>
                    <input type="text" className="input-sav w-full" placeholder="Moussa" />
                  </div>
                  <div>
                    <label className="block text-xs text-sav-text-secondary mb-1.5">Nom</label>
                    <input type="text" className="input-sav w-full" placeholder="Traoré" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-sav-text-secondary mb-1.5">Téléphone</label>
                  <input type="tel" className="input-sav w-full" placeholder="+225 07 00 00 00" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-sav-text-secondary mb-1.5">Marque moto</label>
                    <input type="text" className="input-sav w-full" placeholder="Yamaha" />
                  </div>
                  <div>
                    <label className="block text-xs text-sav-text-secondary mb-1.5">Plaque</label>
                    <input type="text" className="input-sav w-full" placeholder="CI-0000-AB" />
                  </div>
                </div>
                <p className="text-xs text-sav-text-muted">
                  Le livreur recevra ses identifiants et devra être validé avant de pouvoir accepter des missions.
                </p>
              </div>
              <div className="px-6 py-4 border-t border-sav-border flex justify-end gap-3">
                <button onClick={() => setShowCreateModal(false)} className="btn-outline text-sm">Annuler</button>
                <button className="btn-gold text-sm">Créer le compte</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
