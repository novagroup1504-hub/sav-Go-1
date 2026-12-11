'use client';

import { CheckCircle, Bike, Package, Sparkles, Bell } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const NOTIF_ICONS: Record<string, LucideIcon> = {
  delivery: CheckCircle,
  courier: Bike,
  info: Package,
  promo: Sparkles,
};

const NOTIFS = [
  { id: '1', type: 'delivery', title: 'Livraison confirmée', body: 'Votre commande SAV-20261204-0038 a été livrée avec succès.', time: 'Il y a 2h', read: false },
  { id: '2', type: 'courier',  title: 'Livreur en route',   body: 'Traoré Moussa est en route vers l\'adresse de livraison.', time: 'Il y a 2h15', read: false },
  { id: '3', type: 'info',     title: 'Colis collecté',     body: 'Votre colis a été pris en charge par le livreur.', time: 'Il y a 2h30', read: true },
  { id: '4', type: 'promo',    title: 'Bienvenue sur SAV GO !', body: 'Votre compte est actif. Passez votre première commande maintenant.', time: 'Hier', read: true },
];

export default function NotificationsPage() {
  const unread = NOTIFS.filter(n => !n.read).length;

  return (
    <main className="flex-1 flex flex-col">
      <div className="px-5 pt-14 pb-5 border-b border-sav-border">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-sav-text">Notifications</h1>
            {unread > 0 && <p className="text-sav-text-muted text-xs mt-0.5">{unread} non lues</p>}
          </div>
          {unread > 0 && (
            <button className="text-sav-gold text-xs font-medium">Tout lire</button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {NOTIFS.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full gap-3 px-10 text-center">
            <Bell size={48} className="text-sav-text-muted" />
            <p className="text-sav-text font-semibold">Aucune notification</p>
            <p className="text-sav-text-muted text-sm">Vous serez notifié de l&apos;avancement de vos livraisons.</p>
          </div>
        ) : (
          <div className="divide-y divide-sav-border">
            {NOTIFS.map((n) => (
              <div key={n.id} className={`flex gap-3 px-5 py-4 ${!n.read ? 'bg-sav-gold/5' : ''}`}>
                <div className="w-10 h-10 rounded-2xl bg-sav-surface border border-sav-border flex items-center justify-center shrink-0">
                  {(() => { const Icon = NOTIF_ICONS[n.type] || Package; return <Icon size={20} className="text-sav-gold" />; })()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className={`text-sm font-semibold ${!n.read ? 'text-sav-text' : 'text-sav-text-secondary'}`}>
                      {n.title}
                    </p>
                    {!n.read && <span className="w-2 h-2 rounded-full bg-sav-gold shrink-0 mt-1" />}
                  </div>
                  <p className="text-xs text-sav-text-muted mt-0.5 leading-relaxed">{n.body}</p>
                  <p className="text-xs text-sav-text-muted mt-1">{n.time}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
