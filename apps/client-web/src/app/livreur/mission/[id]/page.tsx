'use client';

import { useState } from 'react';
import { Phone, CheckCircle2, Loader2 } from 'lucide-react';
import { NavigationMap } from '@/components/NavigationMap';

const PICKUP_POS   = { lat: 6.7472, lng: -7.3510, label: 'Marché Central — Collecte' };
const DELIVERY_POS = { lat: 6.7380, lng: -7.3420, label: 'Cité CADOS — Livraison' };

type MissionStep = 'going_pickup' | 'arrived_pickup' | 'collected' | 'going_delivery' | 'arrived_delivery' | 'done';

const mockMission = {
  id: 'mission-001',
  reference: 'SAV-20261204-0049',
  pickup: { quartier: 'Marché Central', detail: 'Devant la boucherie', contact: 'Ouattara Jean', tel: '+225 07 44 55 66' },
  delivery: { quartier: 'Cité CADOS', detail: 'Maison verte N°7', contact: 'Coulibaly Aminata', tel: '+225 01 23 45 67' },
  price: 2000,
};

const STEPS: { key: MissionStep; label: string }[] = [
  { key: 'going_pickup',     label: 'En route — collecte' },
  { key: 'arrived_pickup',   label: 'Arrivé au point de collecte' },
  { key: 'collected',        label: 'Colis collecté' },
  { key: 'going_delivery',   label: 'En route — livraison' },
  { key: 'arrived_delivery', label: 'Arrivé chez le client' },
];

const ACTION_LABELS: Record<MissionStep, string> = {
  going_pickup:     'Je suis arrivé au point de collecte',
  arrived_pickup:   "J'ai récupéré le colis",
  collected:        'Je pars en livraison',
  going_delivery:   'Je suis arrivé chez le client',
  arrived_delivery: 'Livraison effectuée ✓',
  done:             '',
};

export default function MissionPage() {
  const [step, setStep] = useState<MissionStep>('going_pickup');
  const [loading, setLoading] = useState(false);

  const stepIdx = STEPS.findIndex(s => s.key === step);

  const nextStep = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    setLoading(false);
    const order: MissionStep[] = ['going_pickup', 'arrived_pickup', 'collected', 'going_delivery', 'arrived_delivery', 'done'];
    const cur = order.indexOf(step);
    if (cur < order.length - 1) setStep(order[cur + 1]);
  };

  if (step === 'done') {
    return (
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-10 text-center">
        <div className="mb-6">
          <div className="relative">
            <div className="w-28 h-28 rounded-full bg-green-500/15 border-2 border-green-500/40 flex items-center justify-center mx-auto">
              <CheckCircle2 size={56} className="text-green-400" />
            </div>
            <div className="absolute inset-0 rounded-full border-2 border-green-500/20 animate-ping" />
          </div>
        </div>
        <h1 className="text-2xl font-black text-sav-text mb-2">Livraison terminée !</h1>
        <p className="text-sav-text-secondary text-sm mb-6">{mockMission.reference}</p>
        <div className="bg-sav-gold/10 border border-sav-gold/30 rounded-2xl px-8 py-5 mb-8 w-full max-w-xs">
          <p className="text-sm text-sav-text-muted mb-1">Gains de cette mission</p>
          <p className="text-4xl font-black text-sav-gold">{mockMission.price.toLocaleString()}</p>
          <p className="text-sm text-sav-gold/70 font-semibold">FCFA</p>
        </div>
        <a href="/livreur" className="btn-gold max-w-xs" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          Retour à l&apos;accueil
        </a>
      </main>
    );
  }

  return (
    <main className="flex-1 flex flex-col">
      {/* Header */}
      <div className="px-5 pt-14 pb-4 border-b border-sav-border">
        <div className="flex items-center justify-between mb-1">
          <h1 className="text-lg font-bold text-sav-text">Mission en cours</h1>
          <span className="text-sav-gold text-xs font-mono">{mockMission.reference}</span>
        </div>
        {/* Stepper */}
        <div className="flex items-center gap-1 mt-3 overflow-x-auto pb-1">
          {STEPS.map((s, i) => {
            const done = i < stepIdx;
            const active = i === stepIdx;
            return (
              <div key={s.key} className="flex items-center gap-1 shrink-0">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                  done ? 'bg-green-500 text-white' : active ? 'bg-sav-gold text-sav-bg' : 'bg-sav-surface border border-sav-border text-sav-text-muted'
                }`}>
                  {done ? '✓' : i + 1}
                </div>
                {i < STEPS.length - 1 && (
                  <div className={`w-5 h-px ${done ? 'bg-green-500' : 'bg-sav-border'}`} />
                )}
              </div>
            );
          })}
        </div>
        <p className="text-sav-text-secondary text-xs mt-2 font-medium">
          {STEPS[stepIdx]?.label}
        </p>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
        {/* Adresses */}
        <div className="bg-sav-surface border border-sav-border rounded-2xl p-4 space-y-4">
          {/* Collecte */}
          <div className={stepIdx >= 2 ? 'opacity-40' : ''}>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 rounded-full bg-green-400" />
              <p className="text-xs text-green-400 font-semibold uppercase tracking-wider">Collecte</p>
              {stepIdx >= 2 && <span className="text-xs text-green-400 font-medium">✓ Récupéré</span>}
            </div>
            <p className="text-sav-text font-semibold pl-5">{mockMission.pickup.quartier}</p>
            <p className="text-sav-text-muted text-xs pl-5 mt-0.5">{mockMission.pickup.detail}</p>
            <div className="flex items-center justify-between pl-5 mt-2.5">
              <p className="text-xs text-sav-text-secondary">{mockMission.pickup.contact}</p>
              <a href={`tel:${mockMission.pickup.tel}`}
                className="w-9 h-9 rounded-full bg-sav-gold/10 border border-sav-gold/30 flex items-center justify-center">
                <Phone size={15} className="text-sav-gold" />
              </a>
            </div>
          </div>

          <div className="border-t border-sav-border" />

          {/* Livraison */}
          <div className={stepIdx < 3 ? 'opacity-40' : ''}>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 rounded-full bg-sav-gold" />
              <p className="text-xs text-sav-gold font-semibold uppercase tracking-wider">Livraison</p>
            </div>
            <p className="text-sav-text font-semibold pl-5">{mockMission.delivery.quartier}</p>
            <p className="text-sav-text-muted text-xs pl-5 mt-0.5">{mockMission.delivery.detail}</p>
            <div className="flex items-center justify-between pl-5 mt-2.5">
              <p className="text-xs text-sav-text-secondary">{mockMission.delivery.contact}</p>
              <a href={`tel:${mockMission.delivery.tel}`}
                className="w-9 h-9 rounded-full bg-sav-gold/10 border border-sav-gold/30 flex items-center justify-center">
                <Phone size={15} className="text-sav-gold" />
              </a>
            </div>
          </div>
        </div>

        {/* Navigation GPS */}
        <NavigationMap
          destination={stepIdx < 2 ? PICKUP_POS : DELIVERY_POS}
          stepLabel={stepIdx < 2 ? 'Point de collecte' : 'Point de livraison'}
        />

        {/* Prix */}
        <div className="bg-sav-gold/5 border border-sav-gold/30 rounded-xl px-4 py-3.5 flex justify-between items-center">
          <div>
            <p className="text-xs text-sav-text-muted">À collecter à la livraison</p>
            <p className="text-xs text-sav-text-muted mt-0.5">Paiement en espèces</p>
          </div>
          <p className="text-xl font-black text-sav-gold">{mockMission.price.toLocaleString()} <span className="text-sm font-semibold">F</span></p>
        </div>

        {/* Conseil étape */}
        {step === 'arrived_delivery' && (
          <div className="bg-sav-surface border border-sav-gold/20 rounded-xl p-4">
            <p className="text-sm text-sav-text font-medium mb-1">Collectez le paiement</p>
            <p className="text-xs text-sav-text-muted leading-relaxed">
              Remettez le colis au destinataire et collectez les <strong className="text-sav-gold">{mockMission.price.toLocaleString()} FCFA</strong> en espèces.
            </p>
          </div>
        )}
      </div>

      {/* Bouton action */}
      <div className="px-5 py-4 border-t border-sav-border">
        <button
          onClick={nextStep}
          disabled={loading}
          className={`btn-gold ${step === 'arrived_delivery' ? 'bg-green-500 hover:bg-green-500' : ''}`}
          style={step === 'arrived_delivery' ? { backgroundColor: '#22c55e' } : {}}
        >
          {loading
            ? <><Loader2 size={18} className="animate-spin" /> Mise à jour…</>
            : ACTION_LABELS[step]
          }
        </button>
      </div>
    </main>
  );
}
