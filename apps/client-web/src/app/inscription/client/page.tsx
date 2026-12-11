'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { User, Phone, Loader2 } from 'lucide-react';
import { BackButton } from '@/components/BackButton';
import { formatPhone, isValidPhone } from '@/lib/utils';
import { saveUser } from '@/lib/mock-auth';

export default function ClientInscriptionPage() {
  const router = useRouter();
  const [form, setForm] = useState({ nom: '', prenom: '', telephone: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const handlePhone = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Supprimer indicatif pays si présent (+225 ou 00225 ou 225)
    let raw = e.target.value.replace(/\D/g, '');
    if (raw.startsWith('225') && raw.length > 10) raw = raw.slice(3);
    if (raw.length > 10) raw = raw.slice(0, 10);
    setForm((f) => ({ ...f, telephone: formatPhone(raw) }));
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.nom.trim()) errs.nom = 'Le nom est requis';
    if (!form.prenom.trim()) errs.prenom = 'Le prénom est requis';
    if (!form.telephone.trim()) errs.telephone = 'Le numéro est requis';
    else if (!isValidPhone(form.telephone)) errs.telephone = 'Numéro invalide (minimum 8 chiffres)';
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    saveUser({
      id: 'mock-' + Date.now(),
      nom: form.nom.trim(),
      prenom: form.prenom.trim(),
      telephone: form.telephone.replace(/\D/g, ''),
      role: 'client',
      status: 'active',
    });
    window.location.href = '/client';
  };

  const field = (name: keyof typeof form) => ({
    value: form[name],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm((f) => ({ ...f, [name]: e.target.value }));
      if (errors[name]) setErrors((er) => { const n = { ...er }; delete n[name]; return n; });
    },
  });

  return (
    <main className="min-h-dvh flex flex-col">
      {/* En-tête */}
      <div className="px-5 pt-14 pb-6 border-b border-sav-border">
        <BackButton href="/" />
        <div className="mt-5 flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-sav-gold/10 border border-sav-gold/20
                          flex items-center justify-center shrink-0">
            <User size={20} className="text-sav-gold" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-sav-text">Créer mon compte</h1>
            <p className="text-sav-text-muted text-xs">Inscription client · SAV GO</p>
          </div>
        </div>
      </div>

      {/* Formulaire */}
      <form onSubmit={handleSubmit} className="flex-1 flex flex-col px-5 py-6 gap-5" noValidate>
        {/* Nom */}
        <div>
          <label htmlFor="nom" className="label-sav">Nom de famille</label>
          <input
            id="nom"
            type="text"
            autoComplete="family-name"
            placeholder="Ex : Koné"
            className={`input-sav ${errors.nom ? 'border-red-500 focus:border-red-500 focus:ring-red-500/40' : ''}`}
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
            placeholder="Ex : Fatima"
            className={`input-sav ${errors.prenom ? 'border-red-500 focus:border-red-500 focus:ring-red-500/40' : ''}`}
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
              autoComplete="off"
              placeholder="07 00 11 22 33"
              className={`input-sav pl-[5.5rem] ${errors.telephone ? 'border-red-500 focus:border-red-500 focus:ring-red-500/40' : ''}`}
              value={form.telephone}
              onChange={handlePhone}
            />
          </div>
          {errors.telephone
            ? <p className="text-red-400 text-xs mt-1.5">{errors.telephone}</p>
            : <p className="text-sav-text-muted text-xs mt-1.5">Numéro CI — sera utilisé pour vous contacter</p>
          }
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Info confidentialité */}
        <div className="bg-sav-surface border border-sav-border rounded-xl p-3.5">
          <p className="text-sav-text-muted text-xs leading-relaxed">
            Vos informations sont utilisées uniquement pour votre compte SAV GO. Elles ne seront pas partagées à des tiers.
          </p>
        </div>

        {/* Bouton */}
        <button type="submit" className="btn-gold" disabled={loading}>
          {loading ? (
            <><Loader2 size={18} className="animate-spin" /> Création en cours…</>
          ) : (
            'Créer mon compte'
          )}
        </button>
      </form>
    </main>
  );
}
