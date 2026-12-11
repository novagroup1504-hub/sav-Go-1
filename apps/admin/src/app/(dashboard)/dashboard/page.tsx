import {
  Package, Bike, TrendingUp, AlertCircle, Clock, CheckCircle,
  XCircle, Zap, Users, CreditCard,
} from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { StatCard } from '@/components/shared/StatCard';
import { OrderStatusBadge } from '@/components/shared/StatusBadge';
import { formatFCFA, formatTimeAgo } from '@/lib/utils';
import { mockDashboardStats, mockOrders, mockRecentActivity, mockCouriers } from '@/lib/mock-data';

export default function DashboardPage() {
  const stats = mockDashboardStats.today;
  const pendingOrders = mockOrders.filter((o) => o.status === 'pending_assignment');
  const activeOrders = mockOrders.filter((o) =>
    ['courier_to_pickup', 'arrived_pickup', 'package_collected', 'en_route', 'arrived'].includes(o.status)
  );
  const onlineCouriers = mockCouriers.filter((c) => c.is_online);

  return (
    <>
      <Header
        title="Tableau de bord"
        subtitle="Vue en temps réel — SAV Livraison Duékoué"
      />

      <div className="flex-1 p-6 space-y-6">
        {/* Alerte commandes en attente */}
        {pendingOrders.length > 0 && (
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg px-4 py-3 flex items-center gap-3">
            <AlertCircle size={18} className="text-amber-400 shrink-0" />
            <div className="flex-1">
              <p className="text-amber-300 text-sm font-medium">
                {pendingOrders.length} commande{pendingOrders.length > 1 ? 's' : ''} en attente d'affectation
              </p>
              <p className="text-amber-400/70 text-xs">Aucun livreur assigné — action requise</p>
            </div>
            <a href="/dispatch" className="text-amber-400 text-sm font-medium hover:text-amber-300 shrink-0">
              Dispatch →
            </a>
          </div>
        )}

        {/* KPIs principaux */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard
            label="Commandes aujourd'hui"
            value={stats.orders_new}
            sub={`${stats.orders_delivered} livrées`}
            icon={Package}
            iconColor="text-sav-gold"
            highlight
          />
          <StatCard
            label="En cours"
            value={stats.orders_in_progress}
            sub={`${stats.orders_pending} en attente`}
            icon={Clock}
            iconColor="text-blue-400"
          />
          <StatCard
            label="Livreurs en ligne"
            value={stats.couriers_online}
            sub={`${stats.couriers_available} disponibles`}
            icon={Bike}
            iconColor="text-green-400"
          />
          <StatCard
            label="CA du jour"
            value={formatFCFA(stats.revenue_fcfa)}
            sub="espèces + mobile"
            icon={TrendingUp}
            iconColor="text-sav-gold"
          />
        </div>

        {/* 2e rangée de stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard label="Livrées" value={stats.orders_delivered} icon={CheckCircle} iconColor="text-green-400" />
          <StatCard label="Annulées" value={stats.orders_cancelled} icon={XCircle} iconColor="text-gray-400" />
          <StatCard label="Échecs" value={stats.orders_failed} icon={XCircle} iconColor="text-red-400" />
          <StatCard label="Incidents ouverts" value={stats.incidents_open} icon={AlertCircle} iconColor="text-orange-400" />
        </div>

        {/* Contenu principal : 2 colonnes */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* File d'attente — commandes sans livreur */}
          <div className="lg:col-span-2 card-sav">
            <div className="flex items-center justify-between px-4 py-3 border-b border-sav-border">
              <div className="flex items-center gap-2">
                <Zap size={16} className="text-amber-400" />
                <h2 className="text-sm font-semibold text-sav-text">Commandes actives</h2>
              </div>
              <a href="/orders" className="text-xs text-sav-gold hover:underline">Voir tout</a>
            </div>

            <div className="divide-y divide-sav-border">
              {[...pendingOrders, ...activeOrders].slice(0, 6).map((order) => (
                <a
                  key={order.id}
                  href={`/orders/${order.id}`}
                  className="flex items-start gap-3 px-4 py-3 hover:bg-sav-surface-2 transition-colors group"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-xs font-mono text-sav-text-secondary">{order.reference}</span>
                      <OrderStatusBadge status={order.status} />
                    </div>
                    <p className="text-sm text-sav-text truncate">{order.delivery_address}</p>
                    <p className="text-xs text-sav-text-muted">
                      {order.courier ? `Livreur : ${order.courier.name}` : '⚠ Aucun livreur'}
                      {' · '}{formatTimeAgo(order.created_at)}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-semibold text-sav-gold">{formatFCFA(order.price_fcfa)}</p>
                    <p className="text-xs text-sav-text-muted">{order.estimated_distance_km} km</p>
                  </div>
                </a>
              ))}

              {pendingOrders.length === 0 && activeOrders.length === 0 && (
                <div className="px-4 py-8 text-center text-sav-text-muted text-sm">
                  Aucune commande active pour le moment
                </div>
              )}
            </div>
          </div>

          {/* Colonne droite */}
          <div className="space-y-6">
            {/* Livreurs en ligne */}
            <div className="card-sav">
              <div className="flex items-center justify-between px-4 py-3 border-b border-sav-border">
                <div className="flex items-center gap-2">
                  <Bike size={16} className="text-green-400" />
                  <h2 className="text-sm font-semibold text-sav-text">Livreurs</h2>
                </div>
                <a href="/couriers" className="text-xs text-sav-gold hover:underline">Gérer</a>
              </div>
              <div className="divide-y divide-sav-border">
                {onlineCouriers.map((courier) => (
                  <div key={courier.id} className="flex items-center gap-3 px-4 py-2.5">
                    <div className="relative">
                      <div className="w-8 h-8 bg-sav-gold/20 rounded-full flex items-center justify-center text-xs text-sav-gold font-bold">
                        {courier.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                      </div>
                      <span className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-sav-surface ${
                        courier.is_available ? 'bg-green-400' : 'bg-amber-400'
                      }`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-sav-text font-medium truncate">{courier.name}</p>
                      <p className="text-xs text-sav-text-muted">
                        {courier.is_available ? 'Disponible' : 'En mission'}
                      </p>
                    </div>
                    <span className="text-xs text-sav-text-secondary">⭐ {courier.average_rating}</span>
                  </div>
                ))}
                {onlineCouriers.length === 0 && (
                  <p className="text-center text-sav-text-muted text-sm py-6">Aucun livreur en ligne</p>
                )}
              </div>
            </div>

            {/* Activité récente */}
            <div className="card-sav">
              <div className="px-4 py-3 border-b border-sav-border">
                <h2 className="text-sm font-semibold text-sav-text">Activité récente</h2>
              </div>
              <div className="divide-y divide-sav-border">
                {mockRecentActivity.map((activity) => (
                  <div key={activity.id} className="px-4 py-2.5">
                    <p className="text-xs text-sav-text leading-relaxed">{activity.message}</p>
                    <p className="text-xs text-sav-text-muted mt-0.5">{formatTimeAgo(activity.time)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Semaine en résumé */}
        <div className="card-sav">
          <div className="px-4 py-3 border-b border-sav-border">
            <h2 className="text-sm font-semibold text-sav-text">Semaine en cours</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 divide-x divide-sav-border">
            {[
              { label: 'Courses', value: mockDashboardStats.week.orders_total },
              { label: 'CA semaine', value: formatFCFA(mockDashboardStats.week.revenue_fcfa) },
              { label: 'Note moyenne', value: `⭐ ${mockDashboardStats.week.average_rating}` },
              { label: 'Taux échec', value: `${(mockDashboardStats.week.failure_rate * 100).toFixed(1)}%` },
              { label: 'Taux annulation', value: `${(mockDashboardStats.week.cancellation_rate * 100).toFixed(1)}%` },
            ].map((item) => (
              <div key={item.label} className="px-4 py-3 text-center">
                <p className="text-sav-text-muted text-xs">{item.label}</p>
                <p className="text-sav-text font-semibold mt-0.5">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
