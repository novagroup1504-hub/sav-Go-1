import { Header } from '@/components/layout/Header';
import { formatDate } from '@/lib/utils';
import { AlertCircle } from 'lucide-react';

const mockClaims = [
  { id: '1', reference: 'TKT-001', order: 'SAV-20261203-0001', customer: 'Koné Fatima', category: 'delay', status: 'open', created_at: new Date(Date.now() - 3600000).toISOString() },
  { id: '2', reference: 'TKT-002', order: 'SAV-20261202-0008', customer: 'Bamba Seydou', category: 'payment_dispute', status: 'in_progress', created_at: new Date(Date.now() - 86400000).toISOString() },
];

const CATEGORY_LABELS: Record<string, string> = {
  delay: 'Retard', courier_not_found: 'Livreur introuvable',
  damaged_package: 'Colis endommagé', wrong_address: 'Mauvaise adresse',
  payment_dispute: 'Paiement contesté', other: 'Autre',
};
const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  open: { label: 'Ouvert', color: 'text-red-400' },
  in_progress: { label: 'En cours', color: 'text-amber-400' },
  waiting_client: { label: 'En attente client', color: 'text-blue-400' },
  resolved: { label: 'Résolu', color: 'text-green-400' },
  closed: { label: 'Fermé', color: 'text-gray-500' },
};

export default function ClaimsPage() {
  return (
    <>
      <Header title="Réclamations" subtitle={`${mockClaims.length} tickets`} />
      <div className="flex-1 p-6 space-y-4">
        <div className="card-sav overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-sav-border">
                {['Ticket', 'Commande', 'Client', 'Catégorie', 'Statut', 'Créé le', 'Actions'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-medium text-sav-text-muted uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-sav-border">
              {mockClaims.map((claim) => (
                <tr key={claim.id} className="hover:bg-sav-surface-2">
                  <td className="px-4 py-3 font-mono text-xs text-sav-text-secondary">{claim.reference}</td>
                  <td className="px-4 py-3 font-mono text-xs text-sav-gold">{claim.order}</td>
                  <td className="px-4 py-3 text-sm text-sav-text">{claim.customer}</td>
                  <td className="px-4 py-3 text-sm text-sav-text-secondary">{CATEGORY_LABELS[claim.category] ?? claim.category}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-medium ${STATUS_LABELS[claim.status]?.color ?? 'text-sav-text'}`}>
                      {STATUS_LABELS[claim.status]?.label ?? claim.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-sav-text-muted">{formatDate(claim.created_at)}</td>
                  <td className="px-4 py-3">
                    <button className="text-xs text-sav-gold hover:underline">Ouvrir</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {mockClaims.length === 0 && (
            <div className="py-12 text-center">
              <AlertCircle size={24} className="text-sav-text-muted mx-auto mb-2" />
              <p className="text-sav-text-muted text-sm">Aucune réclamation en cours</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
