'use client';

import { useState } from 'react';
import { AlertCircle, Bike, Package, Clock, Zap } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { OrderStatusBadge } from '@/components/shared/StatusBadge';
import { formatFCFA, formatTimeAgo } from '@/lib/utils';
import { mockOrders, mockCouriers } from '@/lib/mock-data';

export default function DispatchPage() {
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);
  const [selectedCourier, setSelectedCourier] = useState<string | null>(null);

  const pendingOrders = mockOrders.filter((o) => o.status === 'pending_assignment');
  const activeOrders = mockOrders.filter((o) =>
    ['courier_to_pickup', 'arrived_pickup', 'package_collected', 'en_route', 'arrived'].includes(o.status)
  );
  const availableCouriers = mockCouriers.filter((c) => c.is_available && c.status === 'active');

  function handleAssign() {
    if (!selectedOrder || !selectedCourier) return;
    alert(`Commande ${selectedOrder} assignée au livreur ${selectedCourier} (TODO: appel API)`);
    setSelectedOrder(null);
    setSelectedCourier(null);
  }

  return (
    <>
      <Header title="Dispatch" subtitle="Affectation manuelle des commandes" />

      <div className="flex-1 p-6 space-y-6">
        {/* En-tête stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="card-sav px-4 py-3 border-amber-500/30">
            <p className="text-xs text-amber-400 font-medium">En attente d'affectation</p>
            <p className="text-3xl font-bold text-amber-400 mt-1">{pendingOrders.length}</p>
          </div>
          <div className="card-sav px-4 py-3">
            <p className="text-xs text-sav-text-muted font-medium">En cours</p>
            <p className="text-3xl font-bold text-sav-text mt-1">{activeOrders.length}</p>
          </div>
          <div className="card-sav px-4 py-3">
            <p className="text-xs text-green-400 font-medium">Livreurs disponibles</p>
            <p className="text-3xl font-bold text-green-400 mt-1">{availableCouriers.length}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Commandes en attente */}
          <div className="card-sav">
            <div className="px-4 py-3 border-b border-sav-border flex items-center gap-2">
              <Package size={15} className="text-amber-400" />
              <h2 className="text-sm font-semibold text-sav-text">Commandes en attente</h2>
              {pendingOrders.length > 0 && (
                <span className="ml-auto text-xs bg-amber-500/20 text-amber-400 px-1.5 py-0.5 rounded">
                  {pendingOrders.length}
                </span>
              )}
            </div>
            <div className="divide-y divide-sav-border">
              {pendingOrders.length === 0 ? (
                <div className="px-4 py-10 text-center">
                  <p className="text-sav-text-muted text-sm">✓ Aucune commande en attente</p>
                </div>
              ) : (
                pendingOrders.map((order) => (
                  <div
                    key={order.id}
                    onClick={() => setSelectedOrder(order.id === selectedOrder ? null : order.id)}
                    className={`px-4 py-3 cursor-pointer transition-colors ${
                      selectedOrder === order.id
                        ? 'bg-sav-gold/10 border-l-2 border-sav-gold'
                        : 'hover:bg-sav-surface-2'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-mono text-sav-text-secondary">{order.reference}</p>
                        <p className="text-sm text-sav-text font-medium mt-0.5">{order.delivery_address}</p>
                        <p className="text-xs text-sav-text-muted mt-0.5">
                          {order.pickup_address} → {order.estimated_distance_km} km
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-sm font-bold text-sav-gold">{formatFCFA(order.price_fcfa)}</p>
                        <p className="text-xs text-sav-text-muted">{formatTimeAgo(order.created_at)}</p>
                      </div>
                    </div>
                    {selectedOrder === order.id && (
                      <div className="mt-2 flex items-center gap-1 text-xs text-sav-gold">
                        <Zap size={12} /> Sélectionnée — choisissez un livreur
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Livreurs disponibles */}
          <div className="card-sav">
            <div className="px-4 py-3 border-b border-sav-border flex items-center gap-2">
              <Bike size={15} className="text-green-400" />
              <h2 className="text-sm font-semibold text-sav-text">Livreurs disponibles</h2>
              <span className="ml-auto text-xs bg-green-500/20 text-green-400 px-1.5 py-0.5 rounded">
                {availableCouriers.length}
              </span>
            </div>
            <div className="divide-y divide-sav-border">
              {availableCouriers.length === 0 ? (
                <div className="px-4 py-10 text-center">
                  <AlertCircle size={24} className="text-sav-text-muted mx-auto mb-2" />
                  <p className="text-sav-text-muted text-sm">Aucun livreur disponible</p>
                </div>
              ) : (
                availableCouriers.map((courier) => (
                  <div
                    key={courier.id}
                    onClick={() => setSelectedCourier(courier.id === selectedCourier ? null : courier.id)}
                    className={`px-4 py-3 cursor-pointer transition-colors ${
                      selectedCourier === courier.id
                        ? 'bg-green-500/10 border-l-2 border-green-400'
                        : 'hover:bg-sav-surface-2'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className="w-9 h-9 bg-sav-gold/20 rounded-full flex items-center justify-center text-sm text-sav-gold font-bold">
                          {courier.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                        </div>
                        <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-green-400 border-2 border-sav-surface" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-sav-text">{courier.name}</p>
                        <p className="text-xs text-sav-text-muted">
                          {courier.vehicle.brand} {courier.vehicle.plate} · ⭐ {courier.average_rating}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-green-400">Disponible</p>
                        <p className="text-xs text-sav-text-muted">{courier.total_deliveries} courses</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Bouton d'affectation */}
        {selectedOrder && selectedCourier && (
          <div className="card-sav border-sav-gold/30 p-4 flex items-center gap-4">
            <div className="flex-1">
              <p className="text-sm font-medium text-sav-text">
                Affecter la commande{' '}
                <span className="text-sav-gold font-mono">
                  {mockOrders.find((o) => o.id === selectedOrder)?.reference}
                </span>
                {' '}à{' '}
                <span className="text-green-400">
                  {mockCouriers.find((c) => c.id === selectedCourier)?.name}
                </span>
              </p>
              <p className="text-xs text-sav-text-muted mt-0.5">Cette action notifiera le livreur immédiatement</p>
            </div>
            <div className="flex gap-2 shrink-0">
              <button
                onClick={() => { setSelectedOrder(null); setSelectedCourier(null); }}
                className="btn-outline text-sm"
              >
                Annuler
              </button>
              <button onClick={handleAssign} className="btn-gold text-sm flex items-center gap-2">
                <Zap size={14} />
                Affecter maintenant
              </button>
            </div>
          </div>
        )}

        {/* Commandes actives */}
        <div className="card-sav">
          <div className="px-4 py-3 border-b border-sav-border flex items-center gap-2">
            <Clock size={15} className="text-blue-400" />
            <h2 className="text-sm font-semibold text-sav-text">En cours de livraison</h2>
          </div>
          <div className="divide-y divide-sav-border">
            {activeOrders.map((order) => (
              <div key={order.id} className="flex items-center gap-4 px-4 py-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-sav-text-secondary">{order.reference}</span>
                    <OrderStatusBadge status={order.status} />
                  </div>
                  <p className="text-sm text-sav-text truncate mt-0.5">{order.delivery_address}</p>
                  <p className="text-xs text-sav-text-muted">Livreur : {order.courier?.name ?? '—'}</p>
                </div>
                <a href={`/orders/${order.id}`} className="text-xs text-sav-gold hover:underline shrink-0">Détail</a>
              </div>
            ))}
            {activeOrders.length === 0 && (
              <p className="text-center text-sav-text-muted text-sm py-6">Aucune livraison en cours</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
