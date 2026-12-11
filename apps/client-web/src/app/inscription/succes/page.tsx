'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ClipboardList, Phone, Rocket, CheckCircle } from 'lucide-react';

function SuccessContent() {
  const params = useSearchParams();
  const role = params.get('role') ?? 'client';
  const isLivreur = role === 'livreur';

  return (
    <main className="min-h-dvh flex flex-col items-center justify-center px-6 py-12">
      {/* Icône succès */}
      <div className="mb-8">
        <div className="relative">
          <div className="w-28 h-28 rounded-full bg-sav-gold/10 border-2 border-sav-gold/30
                          flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-sav-gold/15 border border-sav-gold/40
                            flex items-center justify-center">
              <svg viewBox="0 0 48 48" width="48" height="48" fill="none">
                <circle cx="24" cy="24" r="22" stroke="#C8A04A" strokeWidth="2.5" fill="#C8A04A" fillOpacity="0.1"/>
                <path d="M13 24.5l7.5 7.5 15-16" stroke="#C8A04A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
          {/* Cercle animé */}
          <div className="absolute inset-0 rounded-full border-2 border-sav-gold/20 animate-ping" />
        </div>
      </div>

      {/* Titre */}
      <h1 className="text-2xl font-black text-sav-text mb-3 text-center">
        {isLivreur ? 'Demande envoyée !' : 'Bienvenue sur SAV GO !'}
      </h1>

      {/* Message */}
      <div className="max-w-xs text-center space-y-3 mb-10">
        {isLivreur ? (
          <>
            <p className="text-sav-text-secondary text-sm leading-relaxed">
              Votre dossier de livreur a bien été reçu et est en cours de vérification.
            </p>
            <div className="bg-sav-surface border border-sav-border rounded-2xl p-4 text-left space-y-3 mt-4">
              <div className="flex items-start gap-3">
                <span className="shrink-0"><ClipboardList size={20} className="text-sav-gold" /></span>
                <div>
                  <p className="text-sav-text text-sm font-semibold">Examen du dossier</p>
                  <p className="text-sav-text-muted text-xs">Notre équipe vérifie vos documents</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="shrink-0"><Phone size={20} className="text-sav-gold" /></span>
                <div>
                  <p className="text-sav-text text-sm font-semibold">Appel de confirmation</p>
                  <p className="text-sav-text-muted text-xs">Sous 24 à 48 heures ouvrées</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="shrink-0"><Rocket size={20} className="text-sav-gold" /></span>
                <div>
                  <p className="text-sav-text text-sm font-semibold">Activation du compte</p>
                  <p className="text-sav-text-muted text-xs">Commencez à livrer dès validation</p>
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            <p className="text-sav-text-secondary text-sm leading-relaxed">
              Votre compte client a été créé avec succès. Vous pouvez dès maintenant passer votre première commande.
            </p>
            <div className="bg-sav-surface border border-sav-border rounded-2xl p-4 mt-4">
              <p className="text-sav-text text-sm font-medium mb-1 flex items-center gap-1.5"><CheckCircle size={16} className="text-green-400" /> Compte actif</p>
              <p className="text-sav-text-muted text-xs">
                Commandez une livraison à Duékoué en quelques secondes.
              </p>
            </div>
          </>
        )}
      </div>

      {/* Actions */}
      <div className="w-full max-w-xs space-y-3">
        {isLivreur ? (
          <Link href="/" className="btn-gold" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            Retour à l&apos;accueil
          </Link>
        ) : (
          <>
            <Link href="/client" className="btn-gold" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              Commencer à commander
            </Link>
            <Link href="/" className="btn-outline" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              Retour à l&apos;accueil
            </Link>
          </>
        )}
      </div>

      {/* Footer */}
      <div className="mt-8 text-center">
        <p className="text-sav-text-muted text-xs">
          Des questions ? Appelez-nous au{' '}
          <span className="text-sav-gold">+225 XX XX XX XX</span>
        </p>
      </div>
    </main>
  );
}

export default function SuccesPage() {
  return (
    <Suspense>
      <SuccessContent />
    </Suspense>
  );
}
