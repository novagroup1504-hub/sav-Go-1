import Link from 'next/link';
import { MapPin, Package, Bike, CheckCircle, Zap, Lock, Coins, Smartphone, Trophy, Phone, Rocket, Ruler } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const STEPS: { num: string; Icon: LucideIcon; title: string; desc: string }[] = [
  { num: '01', Icon: MapPin, title: 'Choisissez le départ', desc: 'Indiquez où le colis doit être collecté dans Duékoué.' },
  { num: '02', Icon: Package, title: 'Indiquez la destination', desc: 'Entrez l\'adresse du destinataire et son numéro de téléphone.' },
  { num: '03', Icon: Bike, title: 'Un livreur arrive', desc: 'Un livreur certifié SAV GO est affecté en quelques secondes.' },
  { num: '04', Icon: CheckCircle, title: 'Livraison confirmée', desc: 'Le destinataire confirme la réception avec un code secret.' },
];

const FEATURES: { Icon: LucideIcon; title: string; desc: string }[] = [
  { Icon: Zap, title: 'Ultra rapide', desc: 'Livraison en 10 à 30 min dans tout Duékoué.' },
  { Icon: Lock, title: 'Sécurisé', desc: 'Code OTP à la réception. Aucun risque de fraude.' },
  { Icon: Coins, title: 'Prix transparents', desc: 'Tarif affiché avant confirmation. Aucune surprise.' },
  { Icon: Smartphone, title: 'Suivi en temps réel', desc: 'Suivez votre livreur depuis votre téléphone.' },
  { Icon: Trophy, title: 'Livreurs certifiés', desc: 'Chaque livreur est vérifié par notre équipe.' },
  { Icon: Phone, title: 'Support 7j/7', desc: 'Notre équipe répond de 7h à 20h tous les jours.' },
];

const ZONES = [
  'Marché Central', 'Centre Ville', 'Cité CADOS', 'Quartier Résidentiel',
  'Gare Routière', 'Hôpital Général', 'Village Zéo', 'Mosquée Centrale',
  'Église Saint-Pierre', 'Quartier Commerçant', 'Camp Militaire', 'Zone Industrielle',
];

const STATS = [
  { value: '500+', label: 'Livraisons effectuées' },
  { value: '4.8★', label: 'Note moyenne' },
  { value: '< 25 min', label: 'Délai moyen' },
  { value: '12', label: 'Quartiers desservis' },
];

const TESTIMONIALS = [
  { name: 'Koné Fatima', role: 'Cliente', text: 'Rapide et fiable ! Mon colis est arrivé en 15 minutes. Je recommande SAV GO à tout le monde.', stars: 5 },
  { name: 'Bamba Seydou', role: 'Commerçant', text: 'J\'utilise SAV GO tous les jours pour livrer mes clients. Les livreurs sont professionnels et ponctuels.', stars: 5 },
  { name: 'Ouattara Jean', role: 'Client', text: 'Le suivi en temps réel est top ! Je savais exactement où était mon colis à chaque instant.', stars: 5 },
];

const FAQ_ITEMS = [
  { q: 'Combien coûte une livraison ?', a: 'Le tarif de base est de 500 FCFA + 150 FCFA par kilomètre. Le prix exact est affiché avant que vous confirmiez votre commande.' },
  { q: 'Dans quels quartiers livrez-vous ?', a: 'Nous couvrons l\'ensemble de la ville de Duékoué, incluant tous les quartiers principaux et certains villages environnants.' },
  { q: 'Comment devenir livreur SAV GO ?', a: 'Inscrivez-vous via l\'application, fournissez votre CNI et permis de conduire (pour les motos), et notre équipe vous contactera sous 48h.' },
  { q: 'Que se passe-t-il si mon colis est endommagé ?', a: 'SAV GO prend en charge les incidents. Contactez notre support dans les 24h suivant la livraison pour déposer une réclamation.' },
  { q: 'Puis-je annuler une commande ?', a: 'Oui, tant que le livreur n\'a pas encore collecté le colis. L\'annulation est gratuite dans ce cas.' },
];

export default function HomePage() {
  return (
    <main className="min-h-dvh bg-sav-bg text-sav-text overflow-x-hidden">

      {/* ══════════ NAVBAR ══════════ */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-sav-bg/90 backdrop-blur-md border-b border-sav-border">
        <div className="max-w-lg mx-auto px-5 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-sav-gold/15 border border-sav-gold/30 flex items-center justify-center">
              <Bike size={16} className="text-sav-gold" />
            </div>
            <span className="font-black text-sav-gold text-lg tracking-wider">SAV GO</span>
          </div>
          <Link href="/connexion" className="text-sav-gold text-sm font-semibold border border-sav-gold/40 px-4 py-1.5 rounded-full active:scale-95 transition-transform">
            Connexion
          </Link>
        </div>
      </nav>

      {/* ══════════ HERO ══════════ */}
      <section className="pt-24 pb-12 px-5 max-w-lg mx-auto">
        {/* Badge */}
        <div className="flex justify-center mb-6">
          <span className="bg-sav-gold/10 border border-sav-gold/30 text-sav-gold text-xs font-semibold px-4 py-1.5 rounded-full">
            Livraisons express à Duékoué
          </span>
        </div>

        {/* Logo grand */}
        <div className="flex justify-center mb-6">
          <div className="w-28 h-28 rounded-3xl bg-sav-surface border border-sav-border shadow-2xl shadow-sav-gold/10 flex items-center justify-center">
            <svg viewBox="0 0 80 80" width="60" height="60">
              <g transform="translate(40,34)">
                <circle cx="-15" cy="16" r="12" fill="none" stroke="#B8860B" strokeWidth="4"/>
                <circle cx="-15" cy="16" r="3.5" fill="#B8860B"/>
                <circle cx="17" cy="16" r="12" fill="none" stroke="#B8860B" strokeWidth="4"/>
                <circle cx="17" cy="16" r="3.5" fill="#B8860B"/>
                <line x1="-5" y1="16" x2="4" y2="-4" stroke="#B8860B" strokeWidth="4" strokeLinecap="round"/>
                <line x1="4" y1="-4" x2="10" y2="16" stroke="#B8860B" strokeWidth="4" strokeLinecap="round"/>
                <line x1="4" y1="-4" x2="-5" y2="-4" stroke="#B8860B" strokeWidth="4" strokeLinecap="round"/>
                <line x1="10" y1="4" x2="20" y2="4" stroke="#B8860B" strokeWidth="4" strokeLinecap="round"/>
              </g>
            </svg>
          </div>
        </div>

        {/* Titre */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black text-sav-text leading-tight mb-3">
            Livrez et recevez<br />
            <span className="text-sav-gold">à Duékoué</span>
          </h1>
          <p className="text-sav-text-secondary text-base leading-relaxed max-w-sm mx-auto">
            SAV GO connecte les clients et les livreurs pour des livraisons rapides, sécurisées et abordables partout à Duékoué.
          </p>
        </div>

        {/* CTAs principaux */}
        <div className="space-y-3 mb-6">
          <Link href="/inscription/client" className="btn-gold text-base">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>
            Commander une livraison
          </Link>
          <Link href="/inscription/livreur" className="btn-outline text-base">
            <Bike size={20} /> Devenir livreur SAV GO
          </Link>
        </div>

        <p className="text-center text-sav-text-muted text-sm">
          Déjà inscrit ?{' '}
          <Link href="/connexion" className="text-sav-gold font-semibold">Se connecter</Link>
        </p>
      </section>

      {/* ══════════ STATS ══════════ */}
      <section className="px-5 pb-12 max-w-lg mx-auto">
        <div className="grid grid-cols-2 gap-3">
          {STATS.map((s) => (
            <div key={s.label} className="bg-sav-surface border border-sav-border rounded-2xl p-4 text-center">
              <p className="text-2xl font-black text-sav-gold mb-1">{s.value}</p>
              <p className="text-xs text-sav-text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════ COMMENT ÇA MARCHE ══════════ */}
      <section className="px-5 pb-14 max-w-lg mx-auto">
        <div className="text-center mb-8">
          <span className="text-xs font-semibold text-sav-gold uppercase tracking-widest">Simple & rapide</span>
          <h2 className="text-2xl font-black text-sav-text mt-2">Comment ça marche ?</h2>
        </div>
        <div className="space-y-4">
          {STEPS.map((step) => (
            <div key={step.num} className="flex gap-4 items-start bg-sav-surface border border-sav-border rounded-2xl p-4">
              <div className="shrink-0 w-12 h-12 rounded-2xl bg-sav-gold/10 border border-sav-gold/20 flex items-center justify-center">
                <step.Icon size={24} className="text-sav-gold" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold text-sav-gold font-mono">{step.num}</span>
                  <h3 className="text-sm font-bold text-sav-text">{step.title}</h3>
                </div>
                <p className="text-sav-text-muted text-xs leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════ AVANTAGES ══════════ */}
      <section className="px-5 pb-14 max-w-lg mx-auto">
        <div className="text-center mb-8">
          <span className="text-xs font-semibold text-sav-gold uppercase tracking-widest">Pourquoi nous choisir</span>
          <h2 className="text-2xl font-black text-sav-text mt-2">Les avantages SAV GO</h2>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="bg-sav-surface border border-sav-border rounded-2xl p-4">
              <div className="mb-3"><f.Icon size={28} className="text-sav-gold" /></div>
              <h3 className="text-sm font-bold text-sav-text mb-1">{f.title}</h3>
              <p className="text-xs text-sav-text-muted leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════ ZONES DE COUVERTURE ══════════ */}
      <section className="px-5 pb-14 max-w-lg mx-auto">
        <div className="text-center mb-8">
          <span className="text-xs font-semibold text-sav-gold uppercase tracking-widest">Zone de service</span>
          <h2 className="text-2xl font-black text-sav-text mt-2">On livre partout à Duékoué</h2>
          <p className="text-sav-text-muted text-sm mt-2">12 quartiers desservis et en expansion</p>
        </div>
        <div className="bg-sav-surface border border-sav-border rounded-2xl p-4">
          <div className="flex flex-wrap gap-2">
            {ZONES.map((z) => (
              <span key={z} className="bg-sav-bg border border-sav-border text-sav-text-secondary text-xs px-3 py-1.5 rounded-full">
                {z}
              </span>
            ))}
          </div>
          <p className="text-sav-text-muted text-xs mt-4 text-center">
            + Villages environnants sur demande
          </p>
        </div>
      </section>

      {/* ══════════ TÉMOIGNAGES ══════════ */}
      <section className="px-5 pb-14 max-w-lg mx-auto">
        <div className="text-center mb-8">
          <span className="text-xs font-semibold text-sav-gold uppercase tracking-widest">Ce qu&apos;ils disent</span>
          <h2 className="text-2xl font-black text-sav-text mt-2">Nos clients témoignent</h2>
        </div>
        <div className="space-y-4">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="bg-sav-surface border border-sav-border rounded-2xl p-4">
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <span key={i} className="text-sav-gold text-sm">★</span>
                ))}
              </div>
              <p className="text-sav-text-secondary text-sm leading-relaxed mb-4 italic">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-sav-gold/20 border border-sav-gold/30 flex items-center justify-center text-xs font-black text-sav-gold">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-sav-text">{t.name}</p>
                  <p className="text-xs text-sav-text-muted">{t.role} · Duékoué</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════ CTA LIVREUR ══════════ */}
      <section className="px-5 pb-14 max-w-lg mx-auto">
        <div className="bg-sav-gold/8 border-2 border-sav-gold/30 rounded-3xl p-6 text-center">
          <div className="mb-4"><Bike size={48} className="text-sav-gold mx-auto" /></div>
          <h2 className="text-xl font-black text-sav-text mb-2">Rejoignez notre équipe</h2>
          <p className="text-sav-text-secondary text-sm leading-relaxed mb-5">
            Devenez livreur SAV GO et gagnez jusqu&apos;à <strong className="text-sav-gold">67 000 FCFA par mois</strong> à votre propre rythme.
          </p>
          <div className="space-y-2.5 text-sm text-sav-text-muted mb-5">
            {['Travaillez quand vous voulez', 'Gains immédiats en espèces', 'Équipe et support disponibles'].map((item) => (
              <div key={item} className="flex items-center gap-2 justify-center">
                <span className="text-green-400">✓</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
          <Link href="/inscription/livreur" className="btn-gold">
            Devenir livreur maintenant
          </Link>
        </div>
      </section>

      {/* ══════════ FAQ ══════════ */}
      <section className="px-5 pb-14 max-w-lg mx-auto">
        <div className="text-center mb-8">
          <span className="text-xs font-semibold text-sav-gold uppercase tracking-widest">Questions fréquentes</span>
          <h2 className="text-2xl font-black text-sav-text mt-2">Vous avez des questions ?</h2>
        </div>
        <div className="bg-sav-surface border border-sav-border rounded-2xl overflow-hidden divide-y divide-sav-border">
          {FAQ_ITEMS.map((item, i) => (
            <details key={i} className="group">
              <summary className="flex items-center justify-between gap-3 px-4 py-4 cursor-pointer list-none">
                <span className="text-sm font-medium text-sav-text">{item.q}</span>
                <span className="text-sav-gold text-lg shrink-0 group-open:rotate-45 transition-transform">+</span>
              </summary>
              <div className="px-4 pb-4">
                <p className="text-sm text-sav-text-muted leading-relaxed">{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* ══════════ CTA FINAL ══════════ */}
      <section className="px-5 pb-14 max-w-lg mx-auto">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-black text-sav-text">Prêt à commencer ?</h2>
          <p className="text-sav-text-muted text-sm">Inscrivez-vous gratuitement en 2 minutes</p>
          <Link href="/inscription/client" className="btn-gold">
            Commander ma première livraison
          </Link>
          <Link href="/connexion" className="btn-outline">
            J&apos;ai déjà un compte
          </Link>
        </div>
      </section>

      {/* ══════════ FOOTER ══════════ */}
      <footer className="border-t border-sav-border px-5 py-8 max-w-lg mx-auto">
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <span className="font-black text-sav-gold text-xl tracking-wider">SAV GO</span>
          </div>
          <p className="text-sav-text-muted text-xs">
            Livraisons express à Duékoué, Côte d&apos;Ivoire
          </p>
          <div className="flex justify-center gap-6 text-xs text-sav-text-muted">
            <Link href="/inscription/client" className="hover:text-sav-gold transition-colors">S&apos;inscrire</Link>
            <Link href="/connexion" className="hover:text-sav-gold transition-colors">Connexion</Link>
            <Link href="/inscription/livreur" className="hover:text-sav-gold transition-colors">Devenir livreur</Link>
          </div>
          <div className="pt-2 border-t border-sav-border">
            <p className="text-sav-text-muted text-xs">
              Support :{' '}
              <a href="tel:+22500000000" className="text-sav-gold">+225 XX XX XX XX</a>
              {' '}· 7h – 20h tous les jours
            </p>
          </div>
          <p className="text-sav-text-muted text-xs opacity-50">
            © 2026 SAV GO · Tous droits réservés
          </p>
        </div>
      </footer>

    </main>
  );
}
