'use client';

import { useState } from 'react';
import { Save, Tag, AlertTriangle } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { formatFCFA } from '@/lib/utils';

const defaultPricing = {
  base_fare: 500,
  price_per_km: 250,
  minimum_fare: 500,
  waiting_fee_per_min: 25,
  night_supplement: 200,
  priority_supplement: 500,
};

export default function PricingPage() {
  const [pricing, setPricing] = useState(defaultPricing);
  const [saved, setSaved] = useState(false);

  // Simulation calcul prix pour une distance donnée
  const exampleDistance = 3.5;
  const estimatedPrice = Math.max(
    pricing.minimum_fare,
    pricing.base_fare + pricing.price_per_km * exampleDistance
  );

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <>
      <Header title="Tarification" subtitle="Grille tarifaire SAV GO Duékoué" />

      <div className="flex-1 p-6 space-y-6 max-w-3xl">
        {/* Avertissement */}
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg px-4 py-3 flex items-start gap-3">
          <AlertTriangle size={16} className="text-amber-400 mt-0.5 shrink-0" />
          <div>
            <p className="text-amber-300 text-sm font-medium">Grille tarifaire en attente de validation client</p>
            <p className="text-amber-400/70 text-xs mt-0.5">
              Les valeurs ci-dessous sont des placeholders. Remplacez-les avec la grille réelle fournie par SAV Livraison Duékoué.
            </p>
          </div>
        </div>

        {/* Tarifs de base */}
        <div className="card-sav">
          <div className="px-4 py-3 border-b border-sav-border flex items-center gap-2">
            <Tag size={15} className="text-sav-gold" />
            <h2 className="text-sm font-semibold text-sav-text">Tarif Moto — Livraison</h2>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { key: 'base_fare', label: 'Tarif de base', hint: 'Montant fixe à la prise en charge' },
              { key: 'price_per_km', label: 'Prix par kilomètre', hint: 'Montant par km parcouru' },
              { key: 'minimum_fare', label: 'Minimum de course', hint: 'Prix plancher — aucune course ne peut être moins chère' },
              { key: 'waiting_fee_per_min', label: "Frais d'attente / minute", hint: 'Si le livreur attend sur place' },
              { key: 'night_supplement', label: 'Supplément nuit', hint: 'Ajouté entre 20h et 6h' },
              { key: 'priority_supplement', label: 'Supplément prioritaire', hint: 'Pour les livraisons urgentes' },
            ].map(({ key, label, hint }) => (
              <div key={key}>
                <label className="block text-sm text-sav-text font-medium mb-1">{label}</label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={pricing[key as keyof typeof pricing]}
                    onChange={(e) => setPricing((p) => ({ ...p, [key]: Number(e.target.value) }))}
                    className="input-sav flex-1"
                    min={0}
                  />
                  <span className="text-sav-text-secondary text-sm shrink-0">FCFA</span>
                </div>
                <p className="text-xs text-sav-text-muted mt-1">{hint}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Simulateur de prix */}
        <div className="card-sav">
          <div className="px-4 py-3 border-b border-sav-border">
            <h2 className="text-sm font-semibold text-sav-text">Simulateur de prix</h2>
          </div>
          <div className="p-6">
            <p className="text-sm text-sav-text-secondary mb-4">
              Pour une course de {exampleDistance} km (exemple) :
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-sav-text-secondary">Tarif de base</span>
                <span className="text-sav-text">{formatFCFA(pricing.base_fare)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sav-text-secondary">{exampleDistance} km × {formatFCFA(pricing.price_per_km)}/km</span>
                <span className="text-sav-text">{formatFCFA(pricing.price_per_km * exampleDistance)}</span>
              </div>
              <div className="border-t border-sav-border pt-2 flex justify-between font-semibold">
                <span className="text-sav-text">Prix estimé</span>
                <span className="text-sav-gold text-base">{formatFCFA(estimatedPrice)}</span>
              </div>
              {estimatedPrice === pricing.minimum_fare && (
                <p className="text-xs text-amber-400">Prix minimum appliqué</p>
              )}
            </div>
          </div>
        </div>

        {/* Bouton sauvegarder */}
        <div className="flex justify-end gap-3">
          <button className="btn-outline text-sm">Annuler les modifications</button>
          <button
            onClick={handleSave}
            className={`btn-gold flex items-center gap-2 text-sm ${saved ? 'bg-green-500 hover:bg-green-500' : ''}`}
          >
            <Save size={15} />
            {saved ? '✓ Sauvegardé' : 'Publier la grille tarifaire'}
          </button>
        </div>
        <p className="text-xs text-sav-text-muted">
          Les nouveaux tarifs s'appliquent uniquement aux nouvelles commandes. Les commandes en cours conservent leur prix figé à la confirmation.
        </p>
      </div>
    </>
  );
}
