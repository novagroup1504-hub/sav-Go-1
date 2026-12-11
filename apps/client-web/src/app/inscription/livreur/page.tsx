'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Bike, Phone, FileText } from 'lucide-react';
import { BackButton } from '@/components/BackButton';
import { StepIndicator } from '@/components/StepIndicator';
import { formatPhone, isValidPhone } from '@/lib/utils';

type Vehicule = 'moto' | 'velo' | '';

export default function LivreurStep1Page() {
  const router = useRouter();
  const [form, setForm] = useState({ nom: '', prenom: '', telephone: '' });
  const [vehicule, setVehicule] = useState<Vehicule>('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handlePhone = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    if (formatted.replace(/\D/g, '').length <= 10) {
      setForm((f) => ({ ...f, telephone: formatted }));
    }
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.nom.trim()) errs.nom = 'Le nom est requis';
    if (!form.prenom.trim()) errs.prenom = 'Le prénom est requis';
    if (!form.telephone.trim()) errs.telephone = 'Le numéro est requis';
    else if (!isValidPhone(form.telephone)) errs.telephone = 'Numéro invalide (minimum 8 chiffres)';
    if (!vehicule) errs.vehicule = 'Choisissez votre type de véhicule';
    return errs;
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    // Stocker les infos étape 1 en session
    sessionStorage.setItem('livreur_step1', JSON.stringify({ ...form, vehicule }));
    window.location.href = `/inscription/livreur/documents?vehicule=${vehicule}`;
  };

  const field = (name: keyof typeof form) => ({
    value: form[name],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm((f) => ({ ...f, [name]: e.target.value }));
      if (errors[name]) setErrors((er) => { const n = { ...er }; delete n[name]; return n; });
    },
  });

  const selectVehicule = (v: Vehicule) => {
    setVehicule(v);
    if (errors.vehicule) setErrors((er) => { const n = { ...er }; delete n.vehicule; return n; });
  };

  return (
    <main className="min-h-dvh flex flex-col">
      {/* En-tête */}
      <div className="px-5 pt-14 pb-6 border-b border-sav-border">
        <BackButton href="/" />
        <div className="mt-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-sav-gold/10 border border-sav-gold/20
                            flex items-center justify-center shrink-0">
              <Bike size={20} className="text-sav-gold" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-sav-text">Devenir livreur</h1>
              <p className="text-sav-text-muted text-xs">Inscription livreur · SAV GO</p>
            </div>
          </div>
          <StepIndicator current={1} total={2} />
        </div>
      </div>

      {/* Formulaire */}
      <form onSubmit={handleNext} className="flex-1 flex flex-col px-5 py-6 gap-5" noValidate>
        {/* Nom */}
        <div>
          <label htmlFor="nom" className="label-sav">Nom de famille</label>
          <input
            id="nom"
            type="text"
            autoComplete="family-name"
            placeholder="Ex : Traoré"
            className={`input-sav ${errors.nom ? 'border-red-500' : ''}`}
            {...field('nom')}
          />
          {errors.nom && <p className="text-red-400 text-xs mt-1.5">{errors.nom}</p>}
        </div>

        {/* Prénom */}
        <div>
          <label htmlFor="prenom" className="label-sav">Prénom</label>
          <input
            id="prenom"
            type="text"
            autoComplete="given-name"
            placeholder="Ex : Moussa"
            className={`input-sav ${errors.prenom ? 'border-red-500' : ''}`}
            {...field('prenom')}
          />
          {errors.prenom && <p className="text-red-400 text-xs mt-1.5">{errors.prenom}</p>}
        </div>

        {/* Téléphone */}
        <div>
          <label htmlFor="telephone" className="label-sav">Numéro de téléphone</label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none">
              <Phone size={16} className="text-sav-text-muted" />
              <span className="text-sav-text-secondary text-sm font-medium">+225</span>
              <div className="w-px h-4 bg-sav-border" />
            </div>
            <input
              id="telephone"
              type="tel"
              autoComplete="tel"
              inputMode="numeric"
              placeholder="07 55 66 77 88"
              className={`input-sav pl-[5.5rem] ${errors.telephone ? 'border-red-500' : ''}`}
              value={form.telephone}
              onChange={handlePhone}
            />
          </div>
          {errors.telephone && <p className="text-red-400 text-xs mt-1.5">{errors.telephone}</p>}
        </div>

        {/* Type de véhicule */}
        <div>
          <span className="label-sav block">Type de véhicule</span>
          <div className="flex gap-3 mt-1">
            {/* Moto */}
            <button
              type="button"
              className={`vehicle-btn ${vehicule === 'moto' ? 'vehicle-btn-active' : ''}`}
              onClick={() => selectVehicule('moto')}
            >
              <Bike size={32} className={vehicule === 'moto' ? 'text-sav-gold' : 'text-sav-text-secondary'} />
              <span className={`text-sm font-semibold ${vehicule === 'moto' ? 'text-sav-gold' : 'text-sav-text-secondary'}`}>
                Moto
              </span>
              {vehicule === 'moto' && (
                <span className="text-xs text-sav-gold bg-sav-gold/10 px-2 py-0.5 rounded-full">
                  Sélectionné
                </span>
              )}
            </button>

            {/* Vélo */}
            <button
              type="button"
              className={`vehicle-btn ${vehicule === 'velo' ? 'vehicle-btn-active' : ''}`}
              onClick={() => selectVehicule('velo')}
            >
              <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke={vehicule === 'velo' ? '#C8A04A' : '#A0A0A0'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M15 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm-3 11.5V14l-3-3 4-3 2 3h3"/></svg>
              <span className={`text-sm font-semibold ${vehicule === 'velo' ? 'text-sav-gold' : 'text-sav-text-secondary'}`}>
                Vélo
              </span>
              {vehicule === 'velo' && (
                <span className="text-xs text-sav-gold bg-sav-gold/10 px-2 py-0.5 rounded-full">
                  Sélectionné
                </span>
              )}
            </button>
          </div>
          {errors.vehicule && <p className="text-red-400 text-xs mt-2">{errors.vehicule}</p>}
          {vehicule === 'moto' && (
            <p className="text-sav-text-muted text-xs mt-2">
              Vous aurez besoin de votre CNI + permis de conduire à l&apos;étape suivante.
            </p>
          )}
          {vehicule === 'velo' && (
            <p className="text-sav-text-muted text-xs mt-2">
              Vous aurez besoin de votre CNI uniquement à l&apos;étape suivante.
            </p>
          )}
        </div>

        <div className="flex-1" />

        {/* Bouton suivant */}
        <button type="submit" className="btn-gold">
          Continuer
          <span className="ml-1">→</span>
        </button>
      </form>
    </main>
  );
}
