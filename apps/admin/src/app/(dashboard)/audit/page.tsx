import { Header } from '@/components/layout/Header';
import { Shield } from 'lucide-react';
import { formatDate } from '@/lib/utils';

const mockAuditLogs = [
  { id: '1', action: 'order.status_changed', actor: 'Administrateur', details: 'SAV-20261203-0001 → en_route', created_at: new Date(Date.now() - 25 * 60000).toISOString() },
  { id: '2', action: 'courier.activated', actor: 'Administrateur', details: 'Livreur Traoré Moussa activé', created_at: new Date(Date.now() - 2 * 3600000).toISOString() },
  { id: '3', action: 'pricing.updated', actor: 'Administrateur', details: 'Grille tarifaire mise à jour', created_at: new Date(Date.now() - 86400000).toISOString() },
  { id: '4', action: 'order.assigned', actor: 'Système', details: 'SAV-20261203-0004 assigné à Koné Lassina', created_at: new Date(Date.now() - 45 * 60000).toISOString() },
];

export default function AuditPage() {
  return (
    <>
      <Header title="Audit" subtitle="Journal des actions sensibles" />
      <div className="flex-1 p-6 space-y-4">
        <div className="card-sav overflow-hidden">
          <div className="px-4 py-3 border-b border-sav-border flex items-center gap-2">
            <Shield size={15} className="text-sav-gold" />
            <h2 className="text-sm font-semibold text-sav-text">Journal d'audit</h2>
            <span className="ml-auto text-xs text-sav-text-muted">Accès réservé super-administrateur</span>
          </div>
          <table className="w-full">
            <thead>
              <tr className="border-b border-sav-border">
                {['Action', 'Auteur', 'Détails', 'Date'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-medium text-sav-text-muted uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-sav-border">
              {mockAuditLogs.map((log) => (
                <tr key={log.id} className="hover:bg-sav-surface-2">
                  <td className="px-4 py-3">
                    <span className="text-xs font-mono bg-sav-surface-2 text-sav-gold px-1.5 py-0.5 rounded">{log.action}</span>
                  </td>
                  <td className="px-4 py-3 text-sm text-sav-text">{log.actor}</td>
                  <td className="px-4 py-3 text-sm text-sav-text-secondary">{log.details}</td>
                  <td className="px-4 py-3 text-xs text-sav-text-muted">{formatDate(log.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
