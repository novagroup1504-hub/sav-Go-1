import { Header } from '@/components/layout/Header';
import { formatFCFA, formatDate } from '@/lib/utils';
import { mockOrders } from '@/lib/mock-data';
import { PAYMENT_METHOD_LABELS } from '@/lib/constants';

export default function PaymentsPage() {
  const payments = mockOrders.map((o) => ({
    id: o.id,
    reference: o.reference,
    customer: o.customer.name,
    amount_fcfa: o.price_fcfa,
    method: o.payment_method,
    is_paid: o.is_paid,
    order_status: o.status,
    created_at: o.created_at,
  }));

  const totalCollected = payments.filter((p) => p.is_paid).reduce((sum, p) => sum + p.amount_fcfa, 0);
  const totalPending = payments.filter((p) => !p.is_paid && !['cancelled', 'failed'].includes(p.order_status))
    .reduce((sum, p) => sum + p.amount_fcfa, 0);

  return (
    <>
      <Header title="Paiements" subtitle="Suivi financier et rapprochement" />

      <div className="flex-1 p-6 space-y-6">
        {/* KPIs paiements */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="card-sav px-4 py-3">
            <p className="text-xs text-sav-text-muted">Collecté aujourd'hui</p>
            <p className="text-2xl font-bold text-green-400 mt-1">{formatFCFA(totalCollected)}</p>
          </div>
          <div className="card-sav px-4 py-3">
            <p className="text-xs text-sav-text-muted">En attente de paiement</p>
            <p className="text-2xl font-bold text-amber-400 mt-1">{formatFCFA(totalPending)}</p>
          </div>
          <div className="card-sav px-4 py-3">
            <p className="text-xs text-sav-text-muted">Total facturé</p>
            <p className="text-2xl font-bold text-sav-gold mt-1">{formatFCFA(totalCollected + totalPending)}</p>
          </div>
        </div>

        {/* Alerte rapprochement espèces */}
        <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg px-4 py-3">
          <p className="text-blue-300 text-sm font-medium">Rapprochement espèces</p>
          <p className="text-blue-400/70 text-xs mt-0.5">
            Les livreurs doivent déclarer les espèces encaissées en fin de service. Validez les remises en attente.
          </p>
        </div>

        {/* Table paiements */}
        <div className="card-sav overflow-hidden">
          <div className="px-4 py-3 border-b border-sav-border flex items-center justify-between">
            <h2 className="text-sm font-semibold text-sav-text">Transactions</h2>
            <div className="flex gap-2">
              <button className="btn-outline text-xs">Export CSV</button>
              <button className="btn-outline text-xs">Export PDF</button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-sav-border">
                  {['Référence', 'Client', 'Montant', 'Mode', 'Statut paiement', 'Statut commande', 'Date'].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-medium text-sav-text-muted uppercase tracking-wider">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-sav-border">
                {payments.map((payment) => (
                  <tr key={payment.id} className="hover:bg-sav-surface-2 transition-colors">
                    <td className="px-4 py-3">
                      <span className="font-mono text-xs text-sav-text-secondary">{payment.reference}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-sav-text">{payment.customer}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm font-bold text-sav-gold">{formatFCFA(payment.amount_fcfa)}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-sav-text-secondary">{PAYMENT_METHOD_LABELS[payment.method]}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-medium ${
                        payment.is_paid ? 'text-green-400' :
                        ['cancelled', 'failed'].includes(payment.order_status) ? 'text-gray-500' :
                        'text-amber-400'
                      }`}>
                        {payment.is_paid ? '✓ Payée' :
                          ['cancelled', 'failed'].includes(payment.order_status) ? 'Non applicable' :
                          'En attente'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs text-sav-text-secondary capitalize">{payment.order_status.replace('_', ' ')}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs text-sav-text-muted">{formatDate(payment.created_at)}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
