'use client';

import { useState } from 'react';
import { Phone, MessageSquare, ChevronRight, Loader2, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

const FAQ = [
  { q: 'Combien coûte une livraison ?', a: 'Le tarif de base est de 500 FCFA + 150 FCFA/km. Le prix exact est affiché avant confirmation de votre commande.' },
  { q: 'Combien de temps dure une livraison ?', a: 'La plupart des livraisons à Duékoué durent entre 10 et 30 minutes selon la distance.' },
  { q: 'Comment suivre ma livraison ?', a: 'Depuis la page d\'accueil, appuyez sur votre commande active pour accéder au suivi en temps réel.' },
  { q: 'Comment annuler une commande ?', a: 'Vous pouvez annuler depuis le détail de votre commande tant que le livreur n\'a pas encore collecté le colis.' },
  { q: 'Quels types de colis acceptez-vous ?', a: 'Documents, nourriture, médicaments, vêtements, électronique et colis divers. Les objets illégaux sont interdits.' },
];

export default function SupportPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [form, setForm] = useState({ sujet: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.sujet.trim() || !form.message.trim()) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setSent(true);
    setLoading(false);
  };

  return (
    <main className="flex-1 flex flex-col">
      <div className="px-5 pt-14 pb-5 border-b border-sav-border">
        <h1 className="text-xl font-bold text-sav-text">Aide & Support</h1>
        <p className="text-sav-text-muted text-xs mt-0.5">Nous sommes là pour vous aider</p>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
        {/* Contact direct */}
        <div className="grid grid-cols-2 gap-3">
          <a href="tel:+22500000000"
            className="flex flex-col items-center gap-2 bg-sav-surface border border-sav-border rounded-2xl p-4 active:scale-95 transition-transform">
            <div className="w-12 h-12 rounded-full bg-green-500/15 flex items-center justify-center">
              <Phone size={22} className="text-green-400" />
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold text-sav-text">Appeler</p>
              <p className="text-xs text-sav-text-muted">7h – 20h</p>
            </div>
          </a>
          <a href="https://wa.me/22500000000"
            className="flex flex-col items-center gap-2 bg-sav-surface border border-sav-border rounded-2xl p-4 active:scale-95 transition-transform">
            <div className="w-12 h-12 rounded-full bg-green-500/15 flex items-center justify-center">
              <MessageSquare size={22} className="text-green-400" />
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold text-sav-text">WhatsApp</p>
              <p className="text-xs text-sav-text-muted">Réponse rapide</p>
            </div>
          </a>
        </div>

        {/* FAQ */}
        <div>
          <h2 className="text-sm font-semibold text-sav-text-secondary uppercase tracking-wider mb-3">Questions fréquentes</h2>
          <div className="bg-sav-surface border border-sav-border rounded-2xl overflow-hidden divide-y divide-sav-border">
            {FAQ.map((item, i) => (
              <div key={i}>
                <button
                  className="w-full flex items-center gap-3 px-4 py-4 text-left"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="flex-1 text-sm font-medium text-sav-text">{item.q}</span>
                  <ChevronRight size={16} className={`text-sav-text-muted transition-transform ${openFaq === i ? 'rotate-90' : ''}`} />
                </button>
                {openFaq === i && (
                  <div className="px-4 pb-4">
                    <p className="text-sm text-sav-text-muted leading-relaxed">{item.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Formulaire de contact */}
        <div>
          <h2 className="text-sm font-semibold text-sav-text-secondary uppercase tracking-wider mb-3">Envoyer un message</h2>
          {sent ? (
            <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-6 flex flex-col items-center gap-3 text-center">
              <CheckCircle2 size={36} className="text-green-400" />
              <p className="text-sav-text font-semibold">Message envoyé !</p>
              <p className="text-sav-text-muted text-sm">Nous vous répondrons dans les plus brefs délais.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="label-sav">Sujet</label>
                <select className="input-sav" value={form.sujet} onChange={e => setForm(f => ({ ...f, sujet: e.target.value }))}>
                  <option value="">Choisir un sujet…</option>
                  <option>Problème avec une livraison</option>
                  <option>Livreur introuvable</option>
                  <option>Erreur de facturation</option>
                  <option>Colis endommagé</option>
                  <option>Autre</option>
                </select>
              </div>
              <div>
                <label className="label-sav">Message</label>
                <textarea rows={4} className="input-sav resize-none" placeholder="Décrivez votre problème…"
                  value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} />
              </div>
              <button type="submit" disabled={loading || !form.sujet || !form.message.trim()} className="btn-gold">
                {loading ? <><Loader2 size={16} className="animate-spin" /> Envoi…</> : 'Envoyer'}
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
