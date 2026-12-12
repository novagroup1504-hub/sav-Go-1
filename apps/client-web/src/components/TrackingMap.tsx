'use client';

import { useEffect, useRef, useState } from 'react';

const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY || '';

const LIGHT_STYLE = [
  { featureType: 'poi',     stylers: [{ visibility: 'off' }] },
  { featureType: 'transit', stylers: [{ visibility: 'off' }] },
  { elementType: 'labels.icon', stylers: [{ visibility: 'simplified' }] },
];

interface TrackingMapProps {
  pickup:   { lat: number; lng: number; label: string };
  delivery: { lat: number; lng: number; label: string };
  courierPos?: { lat: number; lng: number };
  courierName?: string;
  eta?: string;
  fullScreen?: boolean;
}

function lerp(a: number, b: number, t: number) { return a + (b - a) * t; }

export function TrackingMap({ pickup, delivery, courierPos, courierName = 'Livreur', eta, fullScreen = false }: TrackingMapProps) {
  const mapRef        = useRef<HTMLDivElement>(null);
  const mapObj        = useRef<google.maps.Map | null>(null);
  const courierMarker = useRef<google.maps.Marker | null>(null);
  const routePoints   = useRef<google.maps.LatLng[]>([]);
  const animFrame     = useRef<number>(0);
  const progress      = useRef<number>(0);

  const [live, setLive]     = useState(false);
  const [error, setError]   = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const initMap = () => {
    if (!mapRef.current) return;
    if (!window.google?.maps) {
      setError('Google Maps non disponible');
      setLoading(false);
      return;
    }

    try {
      const center = { lat: lerp(pickup.lat, delivery.lat, 0.5), lng: lerp(pickup.lng, delivery.lng, 0.5) };

      const map = new window.google.maps.Map(mapRef.current, {
        center,
        zoom: 14,
        mapTypeId: 'roadmap',
        styles: LIGHT_STYLE,
        disableDefaultUI: true,
        gestureHandling: fullScreen ? 'greedy' : 'cooperative',
        zoomControl: true,
      });
      mapObj.current = map;
      setLoading(false);

      new window.google.maps.Marker({
        position: pickup,
        map,
        icon: {
          path: window.google.maps.SymbolPath.CIRCLE,
          scale: 10,
          fillColor: '#22c55e',
          fillOpacity: 1,
          strokeColor: '#fff',
          strokeWeight: 2,
        },
        title: pickup.label,
      });

      new window.google.maps.Marker({
        position: delivery,
        map,
        icon: {
          path: window.google.maps.SymbolPath.CIRCLE,
          scale: 10,
          fillColor: '#B8860B',
          fillOpacity: 1,
          strokeColor: '#fff',
          strokeWeight: 2,
        },
        title: delivery.label,
      });

      courierMarker.current = new window.google.maps.Marker({
        position: courierPos ?? pickup,
        map,
        icon: {
          url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">
              <circle cx="20" cy="20" r="18" fill="#22c55e" stroke="white" stroke-width="3"/>
              <path d="M11 25a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm18 0a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm-16-6h6l3-6 3 6h6" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          `),
          scaledSize: new window.google.maps.Size(40, 40),
          anchor: new window.google.maps.Point(20, 20),
        },
        title: courierName,
        zIndex: 999,
      });

      // Tracer la route — essayer Directions, sinon ligne droite
      try {
        const svc      = new window.google.maps.DirectionsService();
        const renderer = new window.google.maps.DirectionsRenderer({
          map,
          suppressMarkers: true,
          polylineOptions: {
            strokeColor: '#B8860B',
            strokeWeight: 4,
            strokeOpacity: 0.8,
          },
        });

        svc.route({
          origin: pickup,
          destination: delivery,
          travelMode: window.google.maps.TravelMode.DRIVING,
        }, (result, status) => {
          if (status === 'OK' && result) {
            renderer.setDirections(result);
            const path = result.routes[0].overview_path;
            routePoints.current = path;
            setLive(true);
            startAnimation(map);
          } else {
            drawFallbackLine(map);
          }
        });
      } catch {
        drawFallbackLine(map);
      }
    } catch (e) {
      setError('Erreur lors du chargement de la carte');
      setLoading(false);
    }
  };

  const drawFallbackLine = (map: google.maps.Map) => {
    const path = [
      new window.google.maps.LatLng(pickup.lat, pickup.lng),
      new window.google.maps.LatLng(lerp(pickup.lat, delivery.lat, 0.3), lerp(pickup.lng, delivery.lng, 0.35)),
      new window.google.maps.LatLng(lerp(pickup.lat, delivery.lat, 0.6), lerp(pickup.lng, delivery.lng, 0.7)),
      new window.google.maps.LatLng(delivery.lat, delivery.lng),
    ];
    new window.google.maps.Polyline({
      path,
      map,
      strokeColor: '#B8860B',
      strokeWeight: 4,
      strokeOpacity: 0.8,
      geodesic: true,
    });
    routePoints.current = path;
    setLive(true);
    startAnimation(map);
  };

  const startAnimation = (map: google.maps.Map) => {
    const SPEED = 0.0008;

    const animate = () => {
      progress.current = (progress.current + SPEED) % 1;
      const pts = routePoints.current;
      if (pts.length < 2) { animFrame.current = requestAnimationFrame(animate); return; }

      const idx = Math.floor(progress.current * (pts.length - 1));
      const t   = (progress.current * (pts.length - 1)) - idx;
      const p1  = pts[Math.min(idx, pts.length - 1)];
      const p2  = pts[Math.min(idx + 1, pts.length - 1)];

      const lat = lerp(p1.lat(), p2.lat(), t);
      const lng = lerp(p1.lng(), p2.lng(), t);
      const pos = new window.google.maps.LatLng(lat, lng);

      courierMarker.current?.setPosition(pos);
      map.panTo(pos);

      animFrame.current = requestAnimationFrame(animate);
    };

    animFrame.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    if (!API_KEY) {
      setError('Clé API Google Maps manquante');
      setLoading(false);
      return;
    }

    const start = () => initMap();

    if (window.google?.maps) { start(); return; }

    const existing = document.getElementById('gmaps-script');
    if (existing) {
      existing.addEventListener('load', start);
      return;
    }

    const script = document.createElement('script');
    script.id = 'gmaps-script';
    script.src = `https://maps.googleapis.com/maps/api/js?key=${API_KEY}&language=fr&loading=async`;
    script.async = true;
    script.defer = true;
    script.onload = start;
    script.onerror = () => {
      setError('Impossible de charger Google Maps. Vérifiez la clé API et que l\'API Maps JavaScript est activée dans Google Cloud Console.');
      setLoading(false);
    };
    document.head.appendChild(script);

    return () => {
      cancelAnimationFrame(animFrame.current);
    };
  }, []);

  const fallback = (message: string) => (
    <div style={{
      width: '100%',
      height: fullScreen ? '100%' : 260,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#F7F7F7',
      borderRadius: fullScreen ? 0 : 16,
      gap: 12,
      padding: 24,
    }}>
      <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="#B8860B" strokeWidth="1.5">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
        <circle cx="12" cy="9" r="2.5" />
      </svg>
      <p style={{ color: '#555', fontSize: 13, textAlign: 'center', margin: 0, maxWidth: 280 }}>{message}</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, width: '100%', maxWidth: 280 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
          <span style={{ width: 8, height: 8, borderRadius: 4, background: '#22c55e', flexShrink: 0 }} />
          <span style={{ color: '#1A1A1A' }}>{pickup.label}</span>
        </div>
        <div style={{ width: 1, height: 12, background: '#DDD', marginLeft: 3.5 }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
          <span style={{ width: 8, height: 8, borderRadius: 4, background: '#B8860B', flexShrink: 0 }} />
          <span style={{ color: '#1A1A1A' }}>{delivery.label}</span>
        </div>
      </div>
    </div>
  );

  if (error) {
    if (fullScreen) {
      return (
        <div className="fixed inset-0 z-0">
          {fallback(error)}
        </div>
      );
    }
    return fallback(error);
  }

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-0">
        {loading && (
          <div style={{
            position: 'absolute', inset: 0, zIndex: 1,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: '#F7F7F7',
          }}>
            <div style={{
              width: 32, height: 32, border: '3px solid #EBEBEB', borderTopColor: '#B8860B',
              borderRadius: '50%', animation: 'spin 0.8s linear infinite',
            }} />
            <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
          </div>
        )}
        <div ref={mapRef} style={{ width: '100%', height: '100%' }} />
      </div>
    );
  }

  return (
    <div className="relative w-full" style={{ height: 260 }}>
      {loading && (
        <div style={{
          position: 'absolute', inset: 0, zIndex: 1, borderRadius: 16,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: '#F7F7F7',
        }}>
          <div style={{
            width: 24, height: 24, border: '3px solid #EBEBEB', borderTopColor: '#B8860B',
            borderRadius: '50%', animation: 'spin 0.8s linear infinite',
          }} />
          <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
        </div>
      )}
      <div ref={mapRef} style={{ width: '100%', height: '100%', borderRadius: 16 }} />

      {live && (
        <div className="absolute top-3 left-3 bg-green-500/90 backdrop-blur rounded-full px-3 py-1.5 flex items-center gap-1.5 pointer-events-none">
          <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
          <span className="text-white text-xs font-bold">EN DIRECT</span>
        </div>
      )}

      {eta && (
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur rounded-xl px-3 py-2 pointer-events-none text-right">
          <p className="text-xs text-sav-text-muted">Arrivée estimée</p>
          <p className="text-sm font-black text-sav-gold">{eta}</p>
        </div>
      )}

      <div className="absolute bottom-3 left-3 right-3 flex justify-center gap-4 pointer-events-none">
        <div className="bg-white/85 backdrop-blur rounded-full px-4 py-1.5 flex gap-4">
          <span className="text-xs text-sav-text-muted flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-green-400 inline-block" /> Collecte
          </span>
          <span className="text-xs text-sav-text-muted flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-sav-gold inline-block" /> Livraison
          </span>
        </div>
      </div>
    </div>
  );
}
