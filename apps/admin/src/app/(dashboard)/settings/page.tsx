'use client';

import { useState } from 'react';
import { Save, Settings } from 'lucide-react';
import { Header } from '@/components/layout/Header';

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    service_active: true,
    city: 'Duékoué',
    offer_timeout: 60,
    max_attempts: 3,
    service_start: '06:00',
    service_end: '22:00',
    support_phone: '+225 00 00 00 00',
    delivery_code_length: 4,
  });

  return (
    <>
      <Header title="Paramètres" subtitle="Configuration de la plateforme SAV GO" />

      <div className="flex-1 p-6 space-y-6 max-w-2xl">
        {/* Service */}
        <div className="card-sav">
          <div className="px-4 py-3 border-b border-sav-border flex items-center gap-2">
            <Settings size={15} className="text-sav-gold" />
            <h2 className="text-sm font-semibold text-sav-text">Service</h2>
          </div>
          <div className="p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-sav-text">Service activé</p>
                <p className="text-xs text-sav-text-muted">Désactiver pour suspendre toutes les nouvelles commandes</p>
              </div>
              <button
                onClick={() => setSettings((s) => ({ ...s, service_active: !s.service_active }))}
                className={`relative w-11 h-6 rounded-full transition-colors ${
                  settings.service_active ? 'bg-sav-gold' : 'bg-sav-border'
                }`}
              >
                <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                  settings.service_active ? 'translate-x-5' : 'translate-x-0'
                }`} />
              </button>
            </div>

            <div>
              <label className="block text-sm font-medium text-sav-text mb-1.5">Ville de service</label>
              <input
                type="text"
                value={settings.city}
                onChange={(e) => setSettings((s) => ({ ...s, city: e.target.value }))}
                className="input-sav w-full"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-sav-text mb-1.5">Heure d'ouverture</label>
                <input
                  type="time"
                  value={settings.service_start}
                  onChange={(e) => setSettings((s) => ({ ...s, service_start: e.target.value }))}
                  className="input-sav w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-sav-text mb-1.5">Heure de fermeture</label>
                <input
                  type="time"
                  value={settings.service_end}
                  onChange={(e) => setSettings((s) => ({ ...s, service_end: e.target.value }))}
                  className="input-sav w-full"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Dispatch */}
        <div className="card-sav">
          <div className="px-4 py-3 border-b border-sav-border">
            <h2 className="text-sm font-semibold text-sav-text">Dispatch automatique</h2>
          </div>
          <div className="p-6 space-y-5">
            <div>
              <label className="block text-sm font-medium text-sav-text mb-1.5">
                Délai d'offre livreur (secondes)
              </label>
              <input
                type="number"
                value={settings.offer_timeout}
                onChange={(e) => setSettings((s) => ({ ...s, offer_timeout: Number(e.target.value) }))}
                className="input-sav w-32"
                min={15}
                max={300}
              />
              <p className="text-xs text-sav-text-muted mt-1">
                Si le livreur ne répond pas dans ce délai, l'offre expire et est envoyée au suivant.
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-sav-text mb-1.5">
                Nombre max. de tentatives avant escalade
              </label>
              <input
                type="number"
                value={settings.max_attempts}
                onChange={(e) => setSettings((s) => ({ ...s, max_attempts: Number(e.target.value) }))}
                className="input-sav w-32"
                min={1}
                max={10}
              />
            </div>
          </div>
        </div>

        {/* Support */}
        <div className="card-sav">
          <div className="px-4 py-3 border-b border-sav-border">
            <h2 className="text-sm font-semibold text-sav-text">Support</h2>
          </div>
          <div className="p-6 space-y-5">
            <div>
              <label className="block text-sm font-medium text-sav-text mb-1.5">Numéro WhatsApp support</label>
              <input
                type="tel"
                value={settings.support_phone}
                onChange={(e) => setSettings((s) => ({ ...s, support_phone: e.target.value }))}
                className="input-sav w-full"
                placeholder="+225 07 00 00 00"
              />
              <p className="text-xs text-amber-400 mt-1">⚠ À renseigner avec le numéro officiel SAV Livraison</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-sav-text mb-1.5">
                Longueur du code OTP de livraison
              </label>
              <select
                value={settings.delivery_code_length}
                onChange={(e) => setSettings((s) => ({ ...s, delivery_code_length: Number(e.target.value) }))}
                className="input-sav w-32"
              >
                <option value={4}>4 chiffres</option>
                <option value={6}>6 chiffres</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button className="btn-gold flex items-center gap-2 text-sm">
            <Save size={15} />
            Sauvegarder les paramètres
          </button>
        </div>
      </div>
    </>
  );
}
