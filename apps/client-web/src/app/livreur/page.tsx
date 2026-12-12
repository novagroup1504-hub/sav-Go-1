'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Phone, MapPin, Package, Clock, ChevronRight, Bike, Ruler, Hourglass } from 'lucide-react';
import { getUser, type MockUser } from '@/lib/mock-auth';
import { cn } from '@/lib/utils';

type ViewState = 'pending_validation' | 'offline' | 'online_waiting' | 'mission';

const mockMission = {
  id: 'mission-001',
  reference: 'SAV-20261204-0049',
  pickup: { quartier: 'Marché Central', detail: 'Devant la boucherie', contact: 'Ouattara Jean', tel: '+225 07 44 55 66' },
  delivery: { quartier: 'Cité CADOS', detail: 'Maison verte N°7', contact: 'Coulibaly Aminata', tel: '+225 01 23 45 67' },
  price: 2000,
  distance: '4.2 km',
  package: 'Autre',
  expiresIn: 45,
};

export default function LivreurHomePage() {
  const router = useRouter();
  const [user, setUser] = useState<MockUser | null>(null);
  const [online, setOnline] = useState(false);
  const [viewState, setViewState] = useState<ViewState>('offline');
  const [missionTimer, setMissionTimer] = useState(mockMission.expiresIn);
  const [showMission, setShowMission] = useState(false);

  useEffect(() => {
    const u = getUser();
    if (!u || u.role !== 'livreur') { router.replace('/connexion'); return; }
    setUser(u);
    if (u.status === 'pending_validation') setViewState('pending_validation');
  }, [router]);

  const toggleOnline = () => {
    if (viewState === 'pending_validation') return;
    const newOnline = !online;
    setOnline(newOnline);
    if (newOnline) {
      setViewState('online_waiting');
      // Simulate incoming mission after 3s
      setTimeout(() => { setShowMission(true); setViewState('mission'); }, 3000);
    } else {
      setViewState('offline');
      setShowMission(false);
    }
  };

  useEffect(() => {
    if (!showMission) return;
    if (missionTimer <= 0) { setShowMission(false); setViewState('online_waiting'); return; }
    const t = setTimeout(() => setMissionTimer(s => s - 1), 1000);
    return () => clearTimeout(t);
  }, [showMission, missionTimer]);

  const earningsToday = 3500;
  const deliveriesToday = 3;

  if (!user) return null;

  return (
    <main className="flex-1 flex flex-col">
      {/* Header */}
      <div className="px-5 pt-14 pb-5 bg-gradient-to-b from-sav-surface to-sav-bg border-b border-sav-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sav-gold/15 border border-sav-gold/30 flex items-center justify-center">
              <Bike size={20} className="text-sav-gold" />
            </div>
            <div>
              <p className="text-sav-text-muted text-sm">Bonjour</p>
              <h1 className="text-xl font-bold text-sav-text">{user.prenom} {user.nom}</h1>
            </div>
          </div>
          <span className={cn(
            'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold',
            online ? 'bg-green-500/15 text-green-400' : 'bg-sav-surface border border-sav-border text-sav-text-muted'
          )}>
            <span className={cn('w-1.5 h-1.5 rounded-full', online ? 'bg-green-400 animate-pulse' : 'bg-sav-text-muted')} />
            {online ? 'En ligne' : 'Hors ligne'}
          </span>
        </div>

        {/* Stats du jour */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-sav-bg border border-sav-border rounded-2xl p-3 text-center">
            <p className="text-xl font-black text-sav-gold">{earningsToday.toLocaleString()}</p>
            <p className="text-xs text-sav-text-muted">FCFA aujourd&apos;hui</p>
          </div>
          <div className="bg-sav-bg border border-sav-border rounded-2xl p-3 text-center">
            <p className="text-xl font-black text-sav-gold">{deliveriesToday}</p>
            <p className="text-xs text-sav-text-muted">livraisons</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-6 space-y-6">

        {/* État : en attente de validation */}
        {viewState === 'pending_validation' && (
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 text-center space-y-3">
            <Hourglass size={40} className="text-amber-400 mx-auto" />
            <h2 className="font-bold text-amber-400 text-lg">Dossier en cours de vérification</h2>
            <p className="text-sav-text-muted text-sm leading-relaxed">
              Notre équipe vérifie vos documents. Vous serez contacté par téléphone sous <strong className="text-sav-text">24 à 48 heures</strong>.
            </p>
            <a href="tel:+22500000000" className="btn-outline mt-2 text-sm py-3">
              <Phone size={16} />
              Contacter SAV GO
            </a>
          </div>
        )}

        {/* Toggle disponibilité */}
        {viewState !== 'pending_validation' && (
          <div className="bg-sav-surface border border-sav-border rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-sav-text">Disponibilité</p>
                <p className="text-sav-text-muted text-xs mt-0.5">
                  {online ? 'Vous recevez des missions' : 'Activez pour recevoir des missions'}
                </p>
              </div>
              <button
                onClick={toggleOnline}
                role="switch"
                aria-checked={online}
                style={{
                  width: 60, height: 32, borderRadius: 16, position: 'relative',
                  backgroundColor: online ? '#22c55e' : '#D1D5DB',
                  transition: 'background-color 0.25s',
                  flexShrink: 0, border: 'none', cursor: 'pointer',
                  boxShadow: online ? '0 0 12px rgba(34,197,94,0.4)' : 'none',
                }}
              >
                <span style={{
                  position: 'absolute',
                  top: 4, left: online ? 28 : 4,
                  width: 24, height: 24,
                  borderRadius: '50%',
                  backgroundColor: 'white',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.3)',
                  transition: 'left 0.25s',
                  display: 'block',
                }} />
              </button>
            </div>
          </div>
        )}

        {/* En attente de mission */}
        {viewState === 'online_waiting' && (
          <div className="flex flex-col items-center gap-4 py-8">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-green-500/10 border-2 border-green-500/30 flex items-center justify-center">
                <Bike size={40} className="text-green-400" />
              </div>
              <div className="absolute inset-0 rounded-full border-2 border-green-500/20 animate-ping" />
            </div>
            <div className="text-center">
              <p className="font-bold text-sav-text text-lg">En attente d&apos;une mission…</p>
              <p className="text-sav-text-muted text-sm mt-1">Vous serez notifié dès qu&apos;une commande arrive</p>
            </div>
            <div className="flex gap-1.5">
              {[0,1,2].map(i => (
                <div key={i} className="w-2 h-2 rounded-full bg-green-400 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </div>
          </div>
        )}

        {/* Mission proposée */}
        {viewState === 'mission' && showMission && (
          <div className="bg-sav-surface border-2 border-sav-gold/50 rounded-2xl overflow-hidden">
            <div className="bg-sav-gold/10 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-sav-gold animate-pulse" />
                <span className="text-sav-gold font-bold text-sm">Nouvelle mission !</span>
              </div>
              <div className="bg-sav-bg rounded-lg px-2.5 py-1 flex items-center gap-1.5">
                <Clock size={13} className="text-red-400" />
                <span className="text-red-400 text-sm font-bold tabular-nums">{missionTimer}s</span>
              </div>
            </div>
            <div className="p-4 space-y-3">
              <p className="text-xs text-sav-text-muted font-mono">{mockMission.reference}</p>
              {/* Itinéraire */}
              <div className="flex gap-2">
                <div className="flex flex-col items-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400 mt-0.5" />
                  <div className="w-px flex-1 bg-sav-border my-1" />
                  <div className="w-2.5 h-2.5 rounded-full bg-sav-gold" />
                </div>
                <div className="flex-1 space-y-2">
                  <div>
                    <p className="text-xs text-green-400 font-medium">COLLECTE</p>
                    <p className="text-sm text-sav-text font-medium">{mockMission.pickup.quartier}</p>
                    <p className="text-xs text-sav-text-muted">{mockMission.pickup.contact}</p>
                  </div>
                  <div>
                    <p className="text-xs text-sav-gold font-medium">LIVRAISON</p>
                    <p className="text-sm text-sav-text font-medium">{mockMission.delivery.quartier}</p>
                    <p className="text-xs text-sav-text-muted">{mockMission.delivery.contact}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-sav-border text-sm">
                <span className="text-sav-text-muted flex items-center gap-1"><Ruler size={14} /> {mockMission.distance}</span>
                <span className="font-black text-sav-gold text-lg">{mockMission.price.toLocaleString()} FCFA</span>
              </div>
              {/* Actions */}
              <div className="flex gap-2 pt-1">
                <button
                  onClick={() => { setShowMission(false); setViewState('online_waiting'); setMissionTimer(mockMission.expiresIn); }}
                  className="flex-1 py-3 rounded-xl border border-red-500/40 text-red-400 font-medium text-sm active:scale-95 transition-transform">
                  Refuser
                </button>
                <a href={`/livreur/mission/${mockMission.id}`}
                  className="flex-2 flex-[2] py-3 rounded-xl bg-sav-gold text-sav-bg font-bold text-sm flex items-center justify-center active:scale-95 transition-transform"
                  style={{ textDecoration: 'none' }}>
                  Accepter la mission
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Offline */}
        {viewState === 'offline' && (
          <div className="text-center py-8 space-y-2">
            <Bike size={48} className="text-sav-text-muted opacity-30" />
            <p className="text-sav-text-muted text-sm">Activez votre disponibilité pour recevoir des missions</p>
          </div>
        )}
      </div>
    </main>
  );
}
