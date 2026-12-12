'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MapPin, User, Package, ChevronRight, ChevronLeft, Loader2, FileText, UtensilsCrossed, Pill, Shirt, Smartphone, Box } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { BackButton } from '@/components/BackButton';
import { formatPhone, isValidPhone, cn } from '@/lib/utils';
import { QUARTIERS, PACKAGE_TYPES, estimatePrice } from '@/lib/mock-auth';

const PACKAGE_ICONS: Record<string, LucideIcon> = {
  documents: FileText,
  nourriture: UtensilsCrossed,
  medicaments: Pill,
  vetements: Shirt,
  electronique: Smartphone,
  autre: Box,
};

type Step = 1 | 2 | 3 | 4;

interface OrderForm {
  pickupQuartier: string;
  pickupDetail: string;
  pickupContactNom: string;
  pickupContactTel: string;
  deliveryQuartier: string;
  deliveryDetail: string;
  deliveryContactNom: string;
  deliveryContactTel: string;
  packageType: string;
  notes: string;
  fragile: boolean;
}

const STEP_LABELS = ['Collecte', 'Livraison', 'Colis', 'Confirmation'];

export default function CommanderPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>(1);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<OrderForm>({
    pickupQuartier: '', pickupDetail: '', pickupContactNom: '', pickupContactTel: '',
    deliveryQuartier: '', deliveryDetail: '', deliveryContactNom: '', deliveryContactTel: '',
    packageType: '', notes: '', fragile: false,
  });
  const [errors, setErrors] = useState<Partial<OrderForm>>({});

  const set = (k: keyof OrderForm, v: string | boolean) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => { const n = { ...e }; delete n[k]; return n; });
  };

  const validateStep = (): boolean => {
    const errs: Partial<OrderForm> = {};
    if (step === 1) {
      if (!form.pickupQuartier) errs.pickupQuartier = 'Choisissez un quartier';
      if (!form.pickupContactNom.trim()) errs.pickupContactNom = 'Nom requis';
      if (!isValidPhone(form.pickupContactTel)) errs.pickupContactTel = 'Numéro invalide';
    }
    if (step === 2) {
      if (!form.deliveryQuartier) errs.deliveryQuartier = 'Choisissez un quartier';
      if (!form.deliveryContactNom.trim()) errs.deliveryContactNom = 'Nom requis';
      if (!isValidPhone(form.deliveryContactTel)) errs.deliveryContactTel = 'Numéro invalide';
    }
    if (step === 3) {
      if (!form.packageType) errs.packageType = 'Choisissez un type';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const next = () => {
    if (!validateStep()) return;
    if (step < 4) setStep((s) => (s + 1) as Step);
  };

  const prev = () => {
    if (step > 1) setStep((s) => (s - 1) as Step);
  };

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    window.location.href = '/client/suivi/cmd-new-001';
  };

  const price = form.pickupQuartier && form.deliveryQuartier
    ? estimatePrice(form.pickupQuartier, form.deliveryQuartier)
    : null;

  return (
    <main className="min-h-dvh pb-40" style={{ WebkitOverflowScrolling: 'touch' }}>
      {/* Header */}
      <div className="px-5 pt-14 pb-4 border-b border-sav-border">
        <BackButton href="/client" />
        <div className="mt-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-sav-text">Nouvelle livraison</h1>
        </div>
        {/* Step bar */}
        <div className="flex items-center gap-1 mt-4">
          {STEP_LABELS.map((label, i) => {
            const s = i + 1;
            const done = step > s;
            const active = step === s;
            return (
              <div key={i} className="flex items-center gap-1 flex-1">
                <div className={cn(
                  'flex-1 flex flex-col items-center gap-1',
                  active ? 'opacity-100' : done ? 'opacity-70' : 'opacity-30'
                )}>
                  <div className={cn(
                    'w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold',
                    active ? 'bg-sav-gold text-sav-bg' : done ? 'bg-green-500 text-white' : 'bg-sav-surface border border-sav-border text-sav-text-muted'
                  )}>
                    {done ? '✓' : s}
                  </div>
                  <span className="text-xs text-sav-text-muted">{label}</span>
                </div>
                {i < 3 && <div className={cn('h-px flex-1 mb-4', done ? 'bg-sav-gold' : 'bg-sav-border')} />}
              </div>
            );
          })}
        </div>
      </div>

      <div className="px-5 py-5 space-y-5">

        {/* ÉTAPE 1 — Collecte */}
        {step === 1 && (
          <>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-3 h-3 rounded-full bg-green-400" />
              <h2 className="font-semibold text-sav-text">Adresse de collecte</h2>
            </div>
            <div>
              <label className="label-sav">Quartier</label>
              <select
                value={form.pickupQuartier}
                onChange={(e) => set('pickupQuartier', e.target.value)}
                className={`input-sav ${errors.pickupQuartier ? 'border-red-500' : ''}`}
              >
                <option value="">Choisir un quartier…</option>
                {QUARTIERS.map((q) => <option key={q} value={q}>{q}</option>)}
              </select>
              {errors.pickupQuartier && <p className="text-red-400 text-xs mt-1">{errors.pickupQuartier}</p>}
            </div>
            <div>
              <label className="label-sav">Précision (optionnel)</label>
              <input type="text" placeholder="Ex: N°12, à côté de la pharmacie" className="input-sav"
                value={form.pickupDetail} onChange={(e) => set('pickupDetail', e.target.value)} />
            </div>
            <div className="border-t border-sav-border pt-4">
              <p className="text-sm font-semibold text-sav-text mb-3">Contact sur place</p>
              <div className="space-y-3">
                <div>
                  <label className="label-sav">Nom du contact</label>
                  <input type="text" placeholder="Ex: Koné Fatima" className={`input-sav ${errors.pickupContactNom ? 'border-red-500' : ''}`}
                    value={form.pickupContactNom} onChange={(e) => set('pickupContactNom', e.target.value)} />
                  {errors.pickupContactNom && <p className="text-red-400 text-xs mt-1">{errors.pickupContactNom}</p>}
                </div>
                <div>
                  <label className="label-sav">Téléphone</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sav-text-secondary text-sm font-semibold">+225</span>
                    <input type="tel" inputMode="numeric" placeholder="07 00 11 22 33"
                      className={`input-sav pl-14 ${errors.pickupContactTel ? 'border-red-500' : ''}`}
                      value={form.pickupContactTel}
                      onChange={(e) => set('pickupContactTel', formatPhone(e.target.value))} />
                  </div>
                  {errors.pickupContactTel && <p className="text-red-400 text-xs mt-1">{errors.pickupContactTel}</p>}
                </div>
              </div>
            </div>
          </>
        )}

        {/* ÉTAPE 2 — Livraison */}
        {step === 2 && (
          <>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-3 h-3 rounded-full bg-sav-gold" />
              <h2 className="font-semibold text-sav-text">Adresse de livraison</h2>
            </div>
            <div>
              <label className="label-sav">Quartier</label>
              <select value={form.deliveryQuartier} onChange={(e) => set('deliveryQuartier', e.target.value)}
                className={`input-sav ${errors.deliveryQuartier ? 'border-red-500' : ''}`}>
                <option value="">Choisir un quartier…</option>
                {QUARTIERS.map((q) => <option key={q} value={q}>{q}</option>)}
              </select>
              {errors.deliveryQuartier && <p className="text-red-400 text-xs mt-1">{errors.deliveryQuartier}</p>}
            </div>
            <div>
              <label className="label-sav">Précision (optionnel)</label>
              <input type="text" placeholder="Ex: Maison bleue, 2ème ruelle" className="input-sav"
                value={form.deliveryDetail} onChange={(e) => set('deliveryDetail', e.target.value)} />
            </div>
            <div className="border-t border-sav-border pt-4">
              <p className="text-sm font-semibold text-sav-text mb-3">Destinataire</p>
              <div className="space-y-3">
                <div>
                  <label className="label-sav">Nom du destinataire</label>
                  <input type="text" placeholder="Ex: Bamba Seydou" className={`input-sav ${errors.deliveryContactNom ? 'border-red-500' : ''}`}
                    value={form.deliveryContactNom} onChange={(e) => set('deliveryContactNom', e.target.value)} />
                  {errors.deliveryContactNom && <p className="text-red-400 text-xs mt-1">{errors.deliveryContactNom}</p>}
                </div>
                <div>
                  <label className="label-sav">Téléphone du destinataire</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sav-text-secondary text-sm font-semibold">+225</span>
                    <input type="tel" inputMode="numeric" placeholder="05 11 22 33 44"
                      className={`input-sav pl-14 ${errors.deliveryContactTel ? 'border-red-500' : ''}`}
                      value={form.deliveryContactTel}
                      onChange={(e) => set('deliveryContactTel', formatPhone(e.target.value))} />
                  </div>
                  {errors.deliveryContactTel && <p className="text-red-400 text-xs mt-1">{errors.deliveryContactTel}</p>}
                </div>
              </div>
            </div>
          </>
        )}

        {/* ÉTAPE 3 — Colis */}
        {step === 3 && (
          <>
            <h2 className="font-semibold text-sav-text">Type de colis</h2>
            <div className="grid grid-cols-3 gap-3">
              {PACKAGE_TYPES.map((pt) => (
                <button key={pt.value} type="button"
                  onClick={() => set('packageType', pt.value)}
                  className={cn(
                    'flex flex-col items-center gap-2 p-3.5 rounded-2xl border-2 transition-all active:scale-95',
                    form.packageType === pt.value
                      ? 'border-sav-gold bg-sav-gold/10'
                      : 'border-sav-border bg-sav-surface'
                  )}>
                  {(() => {
                    const Icon = PACKAGE_ICONS[pt.icon];
                    return Icon ? <Icon size={28} className={form.packageType === pt.value ? 'text-sav-gold' : 'text-sav-text-secondary'} /> : null;
                  })()}
                  <span className={`text-xs font-medium ${form.packageType === pt.value ? 'text-sav-gold' : 'text-sav-text-secondary'}`}>
                    {pt.label}
                  </span>
                </button>
              ))}
            </div>
            {errors.packageType && <p className="text-red-400 text-xs">{errors.packageType}</p>}
            <div>
              <label className="label-sav">Instructions spéciales (optionnel)</label>
              <textarea rows={3} placeholder="Ex: Colis fragile, appeler avant d'arriver..."
                className="input-sav resize-none"
                value={form.notes} onChange={(e) => set('notes', e.target.value)} />
            </div>
            <div className="flex items-center justify-between bg-sav-surface border border-sav-border rounded-xl px-4 py-3.5">
              <div>
                <p className="text-sm font-medium text-sav-text">Colis fragile</p>
                <p className="text-xs text-sav-text-muted">Le livreur sera informé</p>
              </div>
                <button
                type="button"
                onClick={() => set('fragile', !form.fragile)}
                role="switch"
                aria-checked={form.fragile}
                style={{
                  width: 52, height: 30, borderRadius: 15, position: 'relative',
                  backgroundColor: form.fragile ? '#B8860B' : '#D1D5DB',
                  transition: 'background-color 0.2s',
                  flexShrink: 0,
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                <span style={{
                  position: 'absolute',
                  top: 3, left: form.fragile ? 25 : 3,
                  width: 24, height: 24,
                  borderRadius: '50%',
                  backgroundColor: 'white',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.3)',
                  transition: 'left 0.2s',
                  display: 'block',
                }} />
              </button>
            </div>
          </>
        )}

        {/* ÉTAPE 4 — Confirmation */}
        {step === 4 && (
          <>
            <h2 className="font-semibold text-sav-text">Récapitulatif</h2>
            {/* Itinéraire */}
            <div className="bg-sav-surface border border-sav-border rounded-2xl p-4 space-y-3">
              <div className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-green-400 mt-0.5" />
                  <div className="w-px flex-1 bg-sav-border my-1" />
                  <div className="w-3 h-3 rounded-full bg-sav-gold" />
                </div>
                <div className="flex-1 space-y-3">
                  <div>
                    <p className="text-xs text-green-400 font-medium">COLLECTE</p>
                    <p className="text-sm text-sav-text font-medium">{form.pickupQuartier}</p>
                    {form.pickupDetail && <p className="text-xs text-sav-text-muted">{form.pickupDetail}</p>}
                    <p className="text-xs text-sav-text-muted mt-0.5">{form.pickupContactNom} · +225 {form.pickupContactTel}</p>
                  </div>
                  <div>
                    <p className="text-xs text-sav-gold font-medium">LIVRAISON</p>
                    <p className="text-sm text-sav-text font-medium">{form.deliveryQuartier}</p>
                    {form.deliveryDetail && <p className="text-xs text-sav-text-muted">{form.deliveryDetail}</p>}
                    <p className="text-xs text-sav-text-muted mt-0.5">{form.deliveryContactNom} · +225 {form.deliveryContactTel}</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Colis */}
            <div className="bg-sav-surface border border-sav-border rounded-2xl p-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-sav-text-muted">Type de colis</span>
                <span className="text-sav-text">{PACKAGE_TYPES.find(p => p.value === form.packageType)?.label}</span>
              </div>
              {form.fragile && (
                <div className="flex justify-between">
                  <span className="text-sav-text-muted">Fragile</span>
                  <span className="text-amber-400">Oui</span>
                </div>
              )}
            </div>
            {/* Prix */}
            <div className="bg-sav-gold/5 border border-sav-gold/30 rounded-2xl p-4">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-sav-text-secondary">Tarif estimé</p>
                  <p className="text-xs text-sav-text-muted">Paiement à la livraison (espèces)</p>
                </div>
                <p className="text-2xl font-black text-sav-gold">{price?.toLocaleString() ?? '—'} <span className="text-sm font-semibold">FCFA</span></p>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Footer nav */}
      <div className="fixed bottom-0 left-0 right-0 z-40 px-5 py-4 border-t border-sav-border bg-sav-surface flex gap-3" style={{ paddingBottom: 'max(16px, env(safe-area-inset-bottom))' }}>
        {step > 1 && (
          <button onClick={prev} className="btn-outline flex-none w-14">
            <ChevronLeft size={20} />
          </button>
        )}
        {step < 4 ? (
          <button onClick={next} className="btn-gold flex-1">
            Suivant <ChevronRight size={18} />
          </button>
        ) : (
          <button onClick={handleSubmit} disabled={loading} className="btn-gold flex-1">
            {loading ? <><Loader2 size={18} className="animate-spin" /> Envoi…</> : 'Passer la commande'}
          </button>
        )}
      </div>
    </main>
  );
}
