'use client';

import { useState, useEffect } from 'react';
import { Phone, MapPin, ChevronLeft, Package, Bike, ClipboardList, Rocket, CheckCircle } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import dynamic from 'next/dynamic';
import { BottomSheet } from '@/components/BottomSheet';

const TrackingMap = dynamic(() => import('@/components/TrackingMap').then(m => ({ default: m.TrackingMap })), { ssr: false });

const STATUS_ICONS: Record<string, LucideIcon> = {
  created: ClipboardList,
  accepted: Bike,
  collected: Package,
  en_route: Rocket,
  delivered: CheckCircle,
};

const STATUS_STEPS = [
  { key: 'created',   label: 'Commande créée',                  done: true  },
  { key: 'accepted',  label: 'Livreur en route vers la collecte', done: true  },
  { key: 'collected', label: 'Colis collecté',                   done: true  },
  { key: 'en_route',  label: 'En route vers le destinataire',    done: false, active: true },
  { key: 'delivered', label: 'Livré',                            done: false },
];

const mockOrder = {
  reference: 'SAV-20261204-0042',
  pickup:    'Marché Central, Duékoué',
  delivery:  'Cité CADOS, Duékoué',
  destinataire:    'Bamba Seydou',
  destinataireTel: '+225 05 11 22 33',
  price: 1500,
  eta: '18 min',
  distance: '2,4 km',
  courier: { name: 'Traoré Moussa', phone: '+225 07 55 66 77', vehicle: 'Yamaha FZ150 · Rouge' },
};

const PICKUP_POS   = { lat: 6.7472, lng: -7.3510 };
const DELIVERY_POS = { lat: 6.7380, lng: -7.3420 };

const MOTO_IMAGES = [
  '/images/motonoir.png',
  '/images/motorouge.png',
  '/images/motobleu.png',
  '/images/motoorange.png',
  '/images/motoblanche.png',
  '/images/motoviolet.png',
  '/images/motojaune.png',
  '/images/motoverte.png',
  '/images/motogrise.png',
];

function getMotoForOrder(ref: string): string {
  let hash = 0;
  for (let i = 0; i < ref.length; i++) hash = (hash * 31 + ref.charCodeAt(i)) | 0;
  return MOTO_IMAGES[Math.abs(hash) % MOTO_IMAGES.length];
}

export default function SuiviPage() {
  const [showMap, setShowMap] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [mounted, setMounted] = useState(false);
  const motoSrc = getMotoForOrder(mockOrder.reference);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted) return;
    const img = new window.Image();
    img.onload = () => setImageLoaded(true);
    img.src = motoSrc;
  }, [motoSrc, mounted]);

  if (!mounted) {
    return <main style={{ flex: 1, background: '#FFFFFF', minHeight: '100vh' }} />;
  }

  /* ════════ VUE 1 : Écran principal avec moto ════════ */
  if (!showMap) {
    return (
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#FFFFFF', minHeight: '100vh' }}>

        {/* Header */}
        <div style={{ padding: '48px 20px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <a href="/client" style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#555555', fontSize: 14, textDecoration: 'none' }}>
            <ChevronLeft size={18} /> Retour
          </a>
          <span style={{
            background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.4)',
            borderRadius: 20, padding: '5px 14px',
            color: '#22c55e', fontSize: 11, fontWeight: 700,
            display: 'flex', alignItems: 'center', gap: 6,
          }}>
            <span style={{ width: 6, height: 6, borderRadius: 3, background: '#22c55e', animation: 'pulse 2s infinite' }} />
            En route
          </span>
        </div>

        {/* Référence */}
        <div style={{ padding: '0 20px 12px' }}>
          <h1 style={{ color: '#1A1A1A', fontSize: 20, fontWeight: 800, margin: 0 }}>Suivi de livraison</h1>
          <p style={{ color: '#B8860B', fontSize: 12, fontFamily: 'monospace', marginTop: 4 }}>{mockOrder.reference}</p>
        </div>

        {/* Carte moto — une moto différente par commande */}
        <div style={{ padding: '0 20px', marginBottom: 20 }}>
          <div style={{
            borderRadius: 20,
            border: '1px solid #EBEBEB',
            position: 'relative', overflow: 'hidden',
            minHeight: 280,
            background: '#F0F0F0',
          }}>
            {/* Image moto unique par commande */}
            <div style={{
              position: 'absolute', inset: 0,
              backgroundImage: imageLoaded ? `url(${motoSrc})` : 'none',
              backgroundSize: 'cover',
              backgroundPosition: 'center 40%',
              opacity: imageLoaded ? 1 : 0,
              transition: 'opacity 0.4s ease',
            }} />

            {/* Overlay léger */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.1) 35%, rgba(0,0,0,0.3) 65%, rgba(0,0,0,0.75) 100%)',
            }} />

            {/* Contenu */}
            <div style={{ position: 'relative', zIndex: 1, padding: '20px 20px 18px', display: 'flex', flexDirection: 'column', minHeight: 280 }}>

              {/* Badge */}
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 6, alignSelf: 'flex-start',
                background: 'rgba(34,197,94,0.25)', border: '1px solid rgba(34,197,94,0.5)',
                borderRadius: 20, padding: '5px 14px',
                backdropFilter: 'blur(8px)',
              }}>
                <span style={{ width: 6, height: 6, borderRadius: 3, background: '#22c55e' }} />
                <span style={{ color: '#22c55e', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1 }}>
                  Livraison Express
                </span>
              </div>

              {/* Titre */}
              <h3 style={{
                color: 'white', fontSize: 22, fontWeight: 800, margin: '12px 0 0', lineHeight: 1.3,
                textShadow: '0 2px 12px rgba(0,0,0,0.5)',
              }}>
                Votre coursier est<br />en route
              </h3>

              <div style={{ flex: 1 }} />

              {/* ETA + Distance */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: 13 }}>
                  Arrivée estimée · <strong style={{ color: 'white' }}>{mockOrder.eta}</strong>
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="#22c55e" stroke="none">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                  <span style={{ color: 'white', fontSize: 13, fontWeight: 700 }}>{mockOrder.distance}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Livreur */}
        <div style={{ padding: '0 20px', marginBottom: 16 }}>
          <div style={{
            background: '#FFFFFF', border: '1px solid #E0E0E0', borderRadius: 16, padding: 16,
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <div style={{
              width: 48, height: 48, borderRadius: 24,
              background: 'rgba(200,160,74,0.15)', border: '1px solid rgba(200,160,74,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18, fontWeight: 800, color: '#B8860B',
            }}>
              {mockOrder.courier.name.charAt(0)}
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ color: '#1A1A1A', fontWeight: 600, fontSize: 15, margin: 0 }}>{mockOrder.courier.name}</p>
              <p style={{ color: '#6b7280', fontSize: 12, margin: '2px 0 0' }}>{mockOrder.courier.vehicle}</p>
            </div>
            <a href={`tel:${mockOrder.courier.phone}`} style={{
              width: 42, height: 42, borderRadius: 21,
              background: 'rgba(200,160,74,0.1)', border: '1px solid rgba(200,160,74,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              textDecoration: 'none',
            }}>
              <Phone size={18} color="#B8860B" />
            </a>
          </div>
        </div>

        {/* Boutons */}
        <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button onClick={() => setShowMap(true)} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
            background: 'linear-gradient(135deg, #B8860B, #9A7209)',
            color: '#FFFFFF', fontWeight: 700, fontSize: 15,
            padding: '16px 24px', borderRadius: 50,
            border: 'none', cursor: 'pointer',
            boxShadow: '0 4px 20px rgba(200,160,74,0.3)',
          }}>
            <MapPin size={20} />
            Suivre en direct sur la carte
          </button>

          <div style={{
            display: 'flex', alignItems: 'center', gap: 14,
            background: 'rgba(200,160,74,0.05)',
            border: '1px solid rgba(200,160,74,0.15)',
            borderRadius: 16, padding: '14px 18px',
          }}>
            <div style={{ flex: 1 }}>
              <p style={{ color: '#555555', fontSize: 11, margin: 0 }}>Total à payer</p>
              <p style={{ color: '#B8860B', fontSize: 20, fontWeight: 900, margin: 0 }}>
                {mockOrder.price.toLocaleString()} FCFA
              </p>
            </div>
            <span style={{ color: '#6b7280', fontSize: 12 }}>Espèces</span>
          </div>
        </div>

        <div style={{ height: 100 }} />
        <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }`}</style>
      </main>
    );
  }

  /* ════════ VUE 2 : Carte plein écran + Bottom Sheet ════════ */
  return (
    <main className="fixed inset-0 z-[60]" style={{ background: 'transparent' }}>
      {/* Full-screen map */}
      <TrackingMap
        fullScreen
        pickup={{ ...PICKUP_POS, label: mockOrder.pickup }}
        delivery={{ ...DELIVERY_POS, label: mockOrder.delivery }}
        courierName={mockOrder.courier.name}
      />

      {/* Back button (floating) */}
      <button
        onClick={() => setShowMap(false)}
        className="fixed top-12 left-4 z-[80] flex items-center gap-2 bg-white/90 backdrop-blur-lg border border-sav-border rounded-full px-4 py-2.5 active:scale-95 transition-transform shadow-sm"
        style={{ cursor: 'pointer' }}
      >
        <ChevronLeft size={16} className="text-sav-text" />
        <span className="text-sm font-medium text-sav-text">Retour</span>
      </button>

      {/* Live badge (floating) */}
      <div className="fixed top-12 right-4 z-[80] bg-white/90 backdrop-blur-lg border border-green-500/30 rounded-full px-3.5 py-2 flex items-center gap-2 shadow-sm">
        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
        <span className="text-green-600 text-xs font-bold">EN DIRECT</span>
      </div>

      {/* Bottom Sheet */}
      <BottomSheet
        snapPoints={[28, 60, 90]}
        initialSnap={0}
        zIndex={70}
        headerContent={
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-sav-gold/15 border border-sav-gold/30 flex items-center justify-center text-base font-bold text-sav-gold shrink-0">
              {mockOrder.courier.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sav-text text-sm truncate">{mockOrder.courier.name}</p>
              <p className="text-xs text-sav-text-muted truncate">{mockOrder.courier.vehicle}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <div className="bg-sav-gold/10 border border-sav-gold/25 rounded-xl px-3 py-1.5 text-center">
                <p className="text-[10px] text-sav-text-muted leading-tight">ETA</p>
                <p className="text-sm font-black text-sav-gold leading-tight">~8 min</p>
              </div>
              <a
                href={`tel:${mockOrder.courier.phone}`}
                className="w-10 h-10 rounded-full bg-sav-gold/10 border border-sav-gold/30 flex items-center justify-center active:scale-95 transition-transform"
              >
                <Phone size={16} className="text-sav-gold" />
              </a>
            </div>
          </div>
        }
      >
        <div className="space-y-5 pt-4">
          {/* Progression */}
          <div>
            <h2 className="text-sm font-semibold text-sav-text mb-4">Progression</h2>
            <div className="space-y-0">
              {STATUS_STEPS.map((s, i) => (
                <div key={s.key} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm shrink-0 ${
                      s.done   ? 'bg-green-500/20 border border-green-500/40' :
                      s.active ? 'bg-sav-gold/20 border-2 border-sav-gold' :
                                 'bg-sav-surface-2 border border-sav-border'
                    }`}>
                      {(() => { const Icon = STATUS_ICONS[s.key] || Package; return s.done ? <CheckCircle size={14} className="text-green-400" /> : <Icon size={14} className={s.active ? 'text-sav-gold' : 'text-sav-text-muted'} />; })()}
                    </div>
                    {i < STATUS_STEPS.length - 1 && (
                      <div className={`w-px flex-1 my-1 min-h-[20px] ${s.done ? 'bg-green-500/40' : 'bg-sav-border'}`} />
                    )}
                  </div>
                  <div className={`pb-4 flex-1 ${i === STATUS_STEPS.length - 1 ? 'pb-0' : ''}`}>
                    <p className={`text-sm font-medium ${s.active ? 'text-sav-gold' : s.done ? 'text-sav-text' : 'text-sav-text-muted'}`}>
                      {s.label}
                    </p>
                    {s.active && (
                      <p className="text-xs text-sav-text-muted mt-0.5 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-sav-gold animate-pulse" />
                        ~8 min estimé
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Itinéraire */}
          <div className="bg-sav-surface-2 rounded-2xl p-4 space-y-3">
            <div className="flex gap-2 text-sm">
              <MapPin size={15} className="text-green-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-green-400 font-medium">COLLECTE</p>
                <p className="text-sav-text">{mockOrder.pickup}</p>
              </div>
            </div>
            <div className="flex gap-2 text-sm">
              <MapPin size={15} className="text-sav-gold mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-sav-gold font-medium">LIVRAISON</p>
                <p className="text-sav-text">{mockOrder.delivery}</p>
                <p className="text-xs text-sav-text-muted">{mockOrder.destinataire}</p>
              </div>
            </div>
          </div>

          {/* Prix */}
          <div className="flex justify-between items-center bg-sav-gold/5 border border-sav-gold/15 rounded-2xl p-4">
            <span className="text-sav-text-muted text-sm">Total à payer</span>
            <span className="text-sav-gold font-black text-lg">{mockOrder.price.toLocaleString()} FCFA</span>
          </div>
        </div>
      </BottomSheet>
    </main>
  );
}
