'use client';

import { Suspense, useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Loader2, RefreshCw } from 'lucide-react';
import { OtpInput } from '@/components/OtpInput';
import { BackButton } from '@/components/BackButton';
import { saveUser } from '@/lib/mock-auth';

const MOCK_OTP = '1234';

function VerificationForm() {
  const router = useRouter();
  const params = useSearchParams();
  const tel = params.get('tel') ?? '';
  const context = params.get('context') ?? 'connexion'; // 'connexion' | 'inscription'
  const role = params.get('role') ?? 'client';           // 'client' | 'livreur'
  const nom = params.get('nom') ?? '';
  const prenom = params.get('prenom') ?? '';

  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [countdown, setCountdown] = useState(60);
  const [canResend, setCanResend] = useState(false);

  const displayTel = tel.replace(/(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4 $5');

  useEffect(() => {
    if (countdown <= 0) { setCanResend(true); return; }
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  const handleResend = () => {
    setCountdown(60);
    setCanResend(false);
    setStatus('idle');
  };

  const handleComplete = useCallback(async (code: string) => {
    setStatus('loading');
    await new Promise((r) => setTimeout(r, 900));

    if (code !== MOCK_OTP) {
      setStatus('error');
      return;
    }

    // Connexion : lire le rôle depuis sessionStorage si disponible
    if (context === 'connexion') {
      const stored = sessionStorage.getItem('savgo_login_role');
      const userRole = (stored === 'livreur' ? 'livreur' : 'client') as 'client' | 'livreur';
      saveUser({
        id: 'mock-' + Date.now(),
        nom: 'Utilisateur', prenom: 'SAV GO',
        telephone: tel,
        role: userRole,
        status: 'active',
      });
      window.location.href = userRole === 'livreur' ? '/livreur' : '/client';
      return;
    }

    // Inscription
    const step1Raw = sessionStorage.getItem('livreur_step1');
    const step1 = step1Raw ? JSON.parse(step1Raw) : null;

    saveUser({
      id: 'mock-' + Date.now(),
      nom: role === 'livreur' ? (step1?.nom ?? nom) : nom,
      prenom: role === 'livreur' ? (step1?.prenom ?? prenom) : prenom,
      telephone: tel,
      role: role as 'client' | 'livreur',
      status: role === 'livreur' ? 'pending_validation' : 'active',
    });

    sessionStorage.removeItem('livreur_step1');
    window.location.href = '/inscription/succes?role=' + role;
  }, [context, nom, prenom, role, router, tel]);

  return (
    <main className="min-h-dvh flex flex-col">
      <div className="px-5 pt-14 pb-6 border-b border-sav-border">
        <BackButton />
        <div className="mt-6">
          <h1 className="text-2xl font-black text-sav-text">Code de vérification</h1>
          <p className="text-sav-text-secondary text-sm mt-1">
            Code envoyé au{' '}
            <span className="text-sav-text font-semibold">+225 {displayTel || tel}</span>
          </p>
        </div>
      </div>

      <div className="flex-1 flex flex-col px-5 py-10 gap-8">
        {/* OTP boxes */}
        <div className="space-y-4">
          <OtpInput
            onComplete={handleComplete}
            disabled={status === 'loading'}
            error={status === 'error'}
          />
          {status === 'error' && (
            <p className="text-center text-red-400 text-sm font-medium">
              Code incorrect. Vérifiez et réessayez.
            </p>
          )}
          {status === 'loading' && (
            <p className="text-center text-sav-text-muted text-sm flex items-center justify-center gap-2">
              <Loader2 size={16} className="animate-spin" />
              Vérification…
            </p>
          )}
        </div>

        {/* Resend */}
        <div className="text-center space-y-2">
          {canResend ? (
            <button
              type="button"
              onClick={handleResend}
              className="flex items-center gap-2 mx-auto text-sav-gold text-sm font-medium"
            >
              <RefreshCw size={15} />
              Renvoyer le code
            </button>
          ) : (
            <p className="text-sav-text-muted text-sm">
              Renvoyer le code dans{' '}
              <span className="text-sav-text font-semibold tabular-nums">{countdown}s</span>
            </p>
          )}
        </div>

        {/* Dev hint */}
        <div className="mt-auto bg-sav-surface border border-sav-gold/20 rounded-xl p-4">
          <p className="text-xs text-sav-text-muted text-center">
            Mode développement — code test :{' '}
            <strong className="text-sav-gold text-base tracking-widest">1234</strong>
          </p>
        </div>
      </div>
    </main>
  );
}

export default function VerificationPage() {
  return (
    <Suspense>
      <VerificationForm />
    </Suspense>
  );
}
