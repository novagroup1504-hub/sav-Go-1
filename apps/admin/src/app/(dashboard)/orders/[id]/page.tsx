'use client';

import { ArrowLeft, Phone, MapPin, Package, CreditCard, User, Bike, AlertTriangle } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { OrderStatusBadge } from '@/components/shared/StatusBadge';
import { formatFCFA, formatDate } from '@/lib/utils';
import { mockOrders } from '@/lib/mock-data';
import { ORDER_STATUS_LABELS, PAYMENT_METHOD_LABELS } from '@/lib/constants';

export default function OrderDetailPage({ params }: { params: { id: string } }) {
  const order = mockOrders.find((o) => o.id === params.id) ?? mockOrders[0];

  const statusHistory = [
    { status: 'created', label: 'Commande créée', time: order.created_at },
    { status: 'pending_assignment', label: 'En attente livreur', time: new Date(new Date(order.created_at).getTime() + 30000).toISOString() },
    ...(order.courier ? [{ status: 'accepted', label: 'Acceptée par livreur', time: new Date(new Date(order.created_at).getTime() + 120000).toISOString() }] : []),
  ];

  return (
    <>
      <Header title={`Commande ${order.reference}`} />

      <div className="flex-1 p-6 space-y-6">
        {/* En-tête commande */}
        <div className="flex items-center gap-4">
          <a href="/orders" className="p-2 hover:bg-sav-surface rounded-md text-sav-text-secondary hover:text-sav-text">
            <ArrowLeft size={18} />
          </a>
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h2 className="text-lg font-bold text-sav-text font-mono">{order.reference}</h2>
              <OrderStatusBadge status={order.status} />
            </div>
            <p className="text-sav-text-muted text-sm">{formatDate(order.created_at)}</p>
          </div>
          {/* Actions */}
          <div className="flex gap-2">
            {order.status === 'pending_assignment' && (
              <button className="btn-gold text-sm">Assigner un livreur</button>
            )}
            {!['delivered', 'cancelled', 'failed'].includes(order.status) && (
              <button className="btn-outline text-sm text-red-400 border-red-500/30 hover:border-red-400">Annuler</button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Colonne principale */}
          <div className="lg:col-span-2 space-y-6">
            {/* Adresses */}
            <div className="card-sav">
              <div className="px-4 py-3 border-b border-sav-border flex items-center gap-2">
                <MapPin size={15} className="text-sav-gold" />
                <h3 className="text-sm font-semibold text-sav-text">Itinéraire</h3>
              </div>
              <div className="p-4 space-y-4">
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-green-400 mt-0.5" />
                    <div className="w-0.5 flex-1 bg-sav-border my-1" />
                    <div className="w-3 h-3 rounded-full bg-sav-gold" />
                  </div>
                  <div className="flex-1 space-y-4">
                    <div>
                      <p className="text-xs text-green-400 font-medium mb-0.5">DÉPART — COLLECTE</p>
                      <p className="text-sm text-sav-text">{order.pickup_address}</p>
                    </div>
                    <div>
                      <p className="text-xs text-sav-gold font-medium mb-0.5">DESTINATION — LIVRAISON</p>
                      <p className="text-sm text-sav-text">{order.delivery_address}</p>
                      <p className="text-xs text-sav-text-muted mt-0.5">
                        {order.delivery_contact_name} · {order.delivery_contact_phone}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-4 text-xs text-sav-text-muted border-t border-sav-border pt-3">
                  <span>Distance estimée : {order.estimated_distance_km} km</span>
                </div>
              </div>
            </div>

            {/* Historique statuts */}
            <div className="card-sav">
              <div className="px-4 py-3 border-b border-sav-border">
                <h3 className="text-sm font-semibold text-sav-text">Historique des statuts</h3>
              </div>
              <div className="p-4 space-y-3">
                {statusHistory.map((entry, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <div className="w-2 h-2 rounded-full bg-sav-gold mt-1.5 shrink-0" />
                    <div>
                      <p className="text-sm text-sav-text">{entry.label}</p>
                      <p className="text-xs text-sav-text-muted">{formatDate(entry.time)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Colonne droite */}
          <div className="space-y-4">
            {/* Client */}
            <div className="card-sav">
              <div className="px-4 py-3 border-b border-sav-border flex items-center gap-2">
                <User size={15} className="text-sav-gold" />
                <h3 className="text-sm font-semibold text-sav-text">Client</h3>
              </div>
              <div className="p-4">
                <p className="font-medium text-sav-text">{order.customer.name}</p>
                <a href={`tel:${order.customer.phone}`} className="flex items-center gap-1.5 text-sm text-sav-gold mt-1 hover:underline">
                  <Phone size={13} /> {order.customer.phone}
                </a>
              </div>
            </div>

            {/* Livreur */}
            <div className="card-sav">
              <div className="px-4 py-3 border-b border-sav-border flex items-center gap-2">
                <Bike size={15} className="text-sav-gold" />
                <h3 className="text-sm font-semibold text-sav-text">Livreur</h3>
              </div>
              <div className="p-4">
                {order.courier ? (
                  <>
                    <p className="font-medium text-sav-text">{order.courier.name}</p>
                    <a href={`tel:${order.courier.phone}`} className="flex items-center gap-1.5 text-sm text-sav-gold mt-1 hover:underline">
                      <Phone size={13} /> {order.courier.phone}
                    </a>
                  </>
                ) : (
                  <div>
                    <p className="text-amber-400 text-sm">Non assigné</p>
                    <button className="btn-gold text-xs mt-2 w-full">Assigner un livreur</button>
                  </div>
                )}
              </div>
            </div>

            {/* Prix et paiement */}
            <div className="card-sav">
              <div className="px-4 py-3 border-b border-sav-border flex items-center gap-2">
                <CreditCard size={15} className="text-sav-gold" />
                <h3 className="text-sm font-semibold text-sav-text">Paiement</h3>
              </div>
              <div className="p-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-sav-text-secondary">Montant</span>
                  <span className="font-bold text-sav-gold text-base">{formatFCFA(order.price_fcfa)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-sav-text-secondary">Mode</span>
                  <span className="text-sav-text">{PAYMENT_METHOD_LABELS[order.payment_method]}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-sav-text-secondary">Statut</span>
                  <span className={order.is_paid ? 'text-green-400' : 'text-amber-400'}>
                    {order.is_paid ? '✓ Payée' : 'En attente'}
                  </span>
                </div>
              </div>
            </div>

            {/* Colis */}
            <div className="card-sav">
              <div className="px-4 py-3 border-b border-sav-border flex items-center gap-2">
                <Package size={15} className="text-sav-gold" />
                <h3 className="text-sm font-semibold text-sav-text">Colis</h3>
              </div>
              <div className="p-4 space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-sav-text-secondary">Catégorie</span>
                  <span className="text-sav-text">Autre</span>
                </div>
              </div>
            </div>

            {/* Danger zone */}
            {!['delivered', 'cancelled', 'failed'].includes(order.status) && (
              <div className="card-sav border-red-500/20">
                <div className="px-4 py-3 border-b border-red-500/20 flex items-center gap-2">
                  <AlertTriangle size={15} className="text-red-400" />
                  <h3 className="text-sm font-semibold text-red-400">Actions</h3>
                </div>
                <div className="p-4 space-y-2">
                  <button className="w-full text-left text-sm text-red-400 hover:text-red-300 py-1">
                    Annuler la commande
                  </button>
                  <button className="w-full text-left text-sm text-orange-400 hover:text-orange-300 py-1">
                    Marquer comme échouée
                  </button>
                  <button className="w-full text-left text-sm text-blue-400 hover:text-blue-300 py-1">
                    Ouvrir un litige
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
