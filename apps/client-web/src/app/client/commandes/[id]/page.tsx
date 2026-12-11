'use client';

import Link from 'next/link';
import { Phone, MapPin, Package, CreditCard, Star } from 'lucide-react';

const mockOrder = {
  reference: 'SAV-20261204-0038',
  status: 'delivered',
  statusLabel: 'Livrée',
  date: '04 décembre 2026 à 09:12',
  pickup: 'Super U Duékoué',
  pickupContact: 'Koné Fatima · +225 07 00 11 22',
  delivery: 'Quartier Résidentiel, Rue 12',
  deliveryContact: 'Bamba Seydou · +225 05 11 22 33',
  price: 1000,
  packageType: 'Autre',
  courier: { name: 'Traoré Moussa', phone: '+225 07 55 66 77', rating: 4.8 },
  timeline: [
    { label: 'Commande créée', time: '09:00', done: true },
    { label: 'Livreur affecté', time: '09:03', done: true },
    { label: 'Colis collecté', time: '09:08', done: true },
    { label: 'Livrée', time: '09:12', done: true },
  ],
};

export default function CommandeDetailPage() {
  return (
    <main className="flex-1 flex flex-col">
      <div className="px-5 pt-14 pb-4 border-b border-sav-border">
        <Link href="/client/commandes" className="text-sav-text-muted text-sm">← Retour</Link>
        <div className="mt-3 flex items-center justify-between">
          <div>
            <h1 className="font-black text-sav-text text-lg">{mockOrder.reference}</h1>
            <p className="text-sav-text-muted text-xs mt-0.5">{mockOrder.date}</p>
          </div>
          <span className="bg-green-500/15 text-green-400 text-xs font-semibold px-3 py-1.5 rounded-full">
            {mockOrder.statusLabel}
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
        {/* Itinéraire */}
        <div className="bg-sav-surface border border-sav-border rounded-2xl p-4">
          <h2 className="text-xs font-semibold text-sav-text-secondary uppercase tracking-wider mb-3">Itinéraire</h2>
          <div className="flex gap-3">
            <div className="flex flex-col items-center">
              <div className="w-3 h-3 rounded-full bg-green-400 mt-0.5" />
              <div className="w-px flex-1 bg-sav-border my-1" />
              <div className="w-3 h-3 rounded-full bg-sav-gold" />
            </div>
            <div className="flex-1 space-y-3">
              <div>
                <p className="text-xs text-green-400 font-medium">COLLECTE</p>
                <p className="text-sm text-sav-text">{mockOrder.pickup}</p>
                <p className="text-xs text-sav-text-muted">{mockOrder.pickupContact}</p>
              </div>
              <div>
                <p className="text-xs text-sav-gold font-medium">LIVRAISON</p>
                <p className="text-sm text-sav-text">{mockOrder.delivery}</p>
                <p className="text-xs text-sav-text-muted">{mockOrder.deliveryContact}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="bg-sav-surface border border-sav-border rounded-2xl p-4">
          <h2 className="text-xs font-semibold text-sav-text-secondary uppercase tracking-wider mb-3">Chronologie</h2>
          {mockOrder.timeline.map((t, i) => (
            <div key={i} className="flex gap-3 items-start mb-3 last:mb-0">
              <div className="flex flex-col items-center">
                <div className="w-2 h-2 rounded-full bg-sav-gold mt-1 shrink-0" />
                {i < mockOrder.timeline.length - 1 && <div className="w-px flex-1 bg-sav-border mt-1 min-h-[16px]" />}
              </div>
              <div className="flex-1 flex justify-between pb-3 last:pb-0">
                <p className="text-sm text-sav-text">{t.label}</p>
                <p className="text-xs text-sav-text-muted">{t.time}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Livreur */}
        <div className="bg-sav-surface border border-sav-border rounded-2xl p-4">
          <h2 className="text-xs font-semibold text-sav-text-secondary uppercase tracking-wider mb-3">Livreur</h2>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-sav-gold/20 border border-sav-gold/30 flex items-center justify-center font-bold text-sav-gold">
              {mockOrder.courier.name.charAt(0)}
            </div>
            <div className="flex-1">
              <p className="font-semibold text-sav-text">{mockOrder.courier.name}</p>
              <div className="flex items-center gap-1 mt-0.5">
                <Star size={12} className="text-sav-gold fill-sav-gold" />
                <span className="text-xs text-sav-text-muted">{mockOrder.courier.rating}</span>
              </div>
            </div>
            <a href={`tel:${mockOrder.courier.phone}`}
              className="w-9 h-9 rounded-full bg-sav-gold/10 border border-sav-gold/30 flex items-center justify-center">
              <Phone size={16} className="text-sav-gold" />
            </a>
          </div>
        </div>

        {/* Paiement */}
        <div className="bg-sav-surface border border-sav-border rounded-2xl p-4">
          <h2 className="text-xs font-semibold text-sav-text-secondary uppercase tracking-wider mb-3">Paiement</h2>
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-sav-text-muted">Espèces · Payé</p>
              <span className="text-xs text-green-400 mt-0.5 block">✓ Confirmé</span>
            </div>
            <p className="text-xl font-black text-sav-gold">{mockOrder.price.toLocaleString()} FCFA</p>
          </div>
        </div>

        {/* Note */}
        <div className="bg-sav-surface border border-sav-border rounded-2xl p-4">
          <h2 className="text-xs font-semibold text-sav-text-secondary uppercase tracking-wider mb-3">Évaluation</h2>
          <p className="text-sm text-sav-text-muted mb-3">Avez-vous été satisfait de cette livraison ?</p>
          <div className="flex gap-2">
            {[1,2,3,4,5].map((n) => (
              <button key={n} className="flex-1 h-10 rounded-xl bg-sav-surface-2 border border-sav-border text-xl active:scale-95 transition-transform">
                <Star size={18} className="text-sav-gold" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
