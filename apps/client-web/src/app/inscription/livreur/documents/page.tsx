'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { FileText, Loader2, AlertCircle, Bike, Camera } from 'lucide-react';
import { BackButton } from '@/components/BackButton';
import { StepIndicator } from '@/components/StepIndicator';
import { DocumentUpload } from '@/components/DocumentUpload';
import { saveUser } from '@/lib/mock-auth';

type Vehicule = 'moto' | 'velo';

function DocumentsForm() {
  const router = useRouter();
  const params = useSearchParams();
  const vehicule = (params.get('vehicule') ?? 'moto') as Vehicule;

  const [cni, setCni] = useState<File | null>(null);
  const [permis, setPermis] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Vérifier que l'étape 1 a été remplie
  useEffect(() => {
    const data = sessionStorage.getItem('livreur_step1');
    if (!data) router.replace('/inscription/livreur');
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    // Récupère les données étape 1
    const step1Raw = sessionStorage.getItem('livreur_step1');
    const step1 = step1Raw ? JSON.parse(step1Raw) : {};
    // Création directe du compte livreur (pas d'OTP en mode dev)
    saveUser({
      id: 'mock-' + Date.now(),
      nom: step1.nom ?? 'Livreur',
      prenom: step1.prenom ?? 'Test',
      telephone: (step1.telephone ?? '').replace(/\D/g, ''),
      role: 'livreur',
      status: 'active',
    });
    sessionStorage.removeItem('livreur_step1');
    window.location.href = '/livreur';
  };

  const isMoto = vehicule === 'moto';

  return (
    <main className="min-h-dvh flex flex-col">
      {/* En-tête */}
      <div className="px-5 pt-14 pb-6 border-b border-sav-border">
        <BackButton href="/inscription/livreur" />
        <div className="mt-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-sav-gold/10 border border-sav-gold/20
                            flex items-center justify-center shrink-0">
              <FileText size={20} className="text-sav-gold" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-sav-text">Mes documents</h1>
              <p className="text-sav-text-muted text-xs">Inscription livreur · SAV GO</p>
            </div>
          </div>
          <StepIndicator current={2} total={2} />
        </div>
      </div>

      {/* Instructions */}
      <div className="mx-5 mt-5 bg-sav-surface border border-sav-border rounded-xl p-4">
        <div className="flex gap-3">
          <span className="shrink-0"><Bike size={28} className="text-sav-gold" /></span>
          <div>
            <p className="text-sav-text text-sm font-semibold mb-1">
              {isMoto ? 'Livreur moto' : 'Livreur vélo'}
            </p>
            <p className="text-sav-text-muted text-xs leading-relaxed">
              {isMoto
                ? 'Fournissez une photo lisible de votre CNI recto et de votre permis de conduire.'
                : 'Fournissez une photo lisible de votre CNI recto.'}
            </p>
            <p className="text-sav-text-muted text-xs mt-1.5">
              Assurez-vous que les informations sont bien visibles, sans reflet ni ombre.
            </p>
          </div>
        </div>
      </div>

      {/* Formulaire */}
      <form onSubmit={handleSubmit} className="flex-1 flex flex-col px-5 py-6 gap-6" noValidate>
        {/* CNI — toujours requis */}
        <DocumentUpload
          label="Carte Nationale d'Identité (CNI)"
          hint="Photo recto de votre CNI en cours de validité"
          required
          value={cni}
          onChange={setCni}
        />

        {/* Permis — seulement pour moto */}
        {isMoto && (
          <DocumentUpload
            label="Permis de conduire"
            hint="Photo recto de votre permis (catégorie A)"
            required
            value={permis}
            onChange={setPermis}
          />
        )}

        <div className="flex-1" />

        {/* Erreur globale */}
        {error && (
          <div className="flex items-start gap-2 bg-red-500/10 border border-red-500/30 rounded-xl p-3.5">
            <AlertCircle size={16} className="text-red-400 shrink-0 mt-0.5" />
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}

        {/* Info traitement */}
        <div className="bg-sav-surface border border-sav-border rounded-xl p-3.5">
          <p className="text-sav-text-muted text-xs leading-relaxed">
            ⏱️ Votre dossier sera examiné dans les <strong className="text-sav-text-secondary">24 à 48 heures</strong>. Vous recevrez un appel de notre équipe pour confirmation.
          </p>
        </div>

        {/* Bouton */}
        <button
          type="submit"
          className="btn-gold"
          disabled={loading}
        >
          {loading ? (
            <><Loader2 size={18} className="animate-spin" /> Envoi en cours…</>
          ) : (
            'Soumettre ma demande'
          )}
        </button>
      </form>
    </main>
  );
}

export default function DocumentsPage() {
  return (
    <Suspense>
      <DocumentsForm />
    </Suspense>
  );
}
