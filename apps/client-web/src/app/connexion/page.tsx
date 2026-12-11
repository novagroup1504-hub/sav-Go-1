'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Phone, ArrowRight } from 'lucide-react';
import { BackButton } from '@/components/BackButton';
import { formatPhone, isValidPhone } from '@/lib/utils';
import { saveUser, getUser } from '@/lib/mock-auth';

export default function ConnexionPage() {
  const router = useRouter();
  const [telephone, setTelephone] = useState('');
  const [error, setError] = useState('');

  const handlePhone = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    if (formatted.replace(/\D/g, '').length <= 10) {
      setTelephone(formatted);
      setError('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidPhone(telephone)) {
      setError('Entrez un numéro valide (minimum 8 chiffres)');
      return;
    }
    const digits = telephone.replace(/\D/g, '');
    // Connexion directe sans OTP (mode dev)
    const existing = getUser();
    const role = existing?.role ?? 'client';
    saveUser({
      id: existing?.id ?? 'mock-' + Date.now(),
      nom: existing?.nom ?? 'Utilisateur',
      prenom: existing?.prenom ?? 'Test',
      telephone: digits,
      role,
      status: 'active',
    });
    window.location.href = role === 'livreur' ? '/livreur' : '/client';
  };

  return (
    <main className="min-h-dvh flex flex-col">
      <div className="px-5 pt-14 pb-6 border-b border-sav-border">
        <BackButton href="/" />
        <div className="mt-6">
          <h1 className="text-2xl font-black text-sav-text">Connexion</h1>
          <p className="text-sav-text-muted text-sm mt-1">Entrez votre numéro pour recevoir un code</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex-1 flex flex-col px-5 py-8 gap-6" noValidate>
        {/* Illustration */}
        <div className="flex justify-center py-4">
          <div className="w-24 h-24 rounded-3xl bg-sav-surface border border-sav-border
                          flex items-center justify-center">
            <Phone size={40} className="text-sav-gold" />
          </div>
        </div>

        {/* Numéro de téléphone */}
        <div>
          <label className="label-sav">Votre numéro de téléphone</label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none">
              <span className="text-sav-text-secondary text-sm font-semibold">+225</span>
              <div className="w-px h-4 bg-sav-border" />
            </div>
            <input
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              autoFocus
              placeholder="07 00 11 22 33"
              value={telephone}
              onChange={handlePhone}
              className={`input-sav pl-16 ${error ? 'border-red-500' : ''}`}
            />
          </div>
          {error
            ? <p className="text-red-400 text-xs mt-1.5">{error}</p>
            : <p className="text-sav-text-muted text-xs mt-1.5">Un code à 4 chiffres vous sera envoyé par SMS</p>
          }
        </div>

        <div className="flex-1" />

        <div className="bg-sav-surface border border-sav-gold/20 rounded-xl p-3.5">
          <p className="text-sav-text-muted text-xs leading-relaxed">
            Mode test — connexion instantanée sans OTP
          </p>
        </div>

        <button
          type="submit"
          className="btn-gold"
          disabled={telephone.replace(/\D/g, '').length < 8}
        >
          Se connecter
          <ArrowRight size={18} />
        </button>

        <p className="text-center text-sav-text-muted text-xs">
          Pas encore de compte ?{' '}
          <a href="/" className="text-sav-gold">S&apos;inscrire</a>
        </p>
      </form>
    </main>
  );
}
