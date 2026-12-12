'use client';

import { useEffect, useRef, useState } from 'react';

const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY || '';

declare global {
  interface Window { __gmapsReady?: () => void; }
}

interface TrackingMapProps {
  pickup:   { lat: number; lng: number; label: string };
  delivery: { lat: number; lng: number; label: string };
  courierPos?: { lat: number; lng: number };
  courierName?: string;
  eta?: string;
  fullScreen?: boolean;
}

function lerp(a: number, b: number, t: number) { return a + (b - a) * t; }

export function TrackingMap({ pickup, delivery, courierPos, courierName = 'Livreur', fullScreen = false }: TrackingMapProps) {
  const mapRef      = useRef<HTMLDivElement>(null);
  const mapInst     = useRef<google.maps.Map | null>(null);
  const courierMk   = useRef<google.maps.Marker | null>(null);
  const animFrame   = useRef<number>(0);
  const progress    = useRef<number>(0);
  const routePts    = useRef<google.maps.LatLng[]>([]);

  const [mounted, setMounted] = useState(false);
  const [status, setStatus]   = useState<'loading' | 'ready' | 'error'>('loading');
  const [errMsg, setErrMsg]   = useState('');

  useEffect(() => { setMounted(true); }, []);

  const initMap = () => {
    if (!mapRef.current || mapInst.current) return;
    if (!window.google?.maps) {
      setStatus('error');
      setErrMsg('Google Maps non disponible');
      return;
    }

    const el = mapRef.current;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) {
      setTimeout(initMap, 200);
      return;
    }

    const map = new google.maps.Map(el, {
      center: { lat: lerp(pickup.lat, delivery.lat, 0.5), lng: lerp(pickup.lng, delivery.lng, 0.5) },
      zoom: 14,
      disableDefaultUI: true,
      zoomControl: true,
      styles: [
        { featureType: 'poi', stylers: [{ visibility: 'off' }] },
        { featureType: 'transit', stylers: [{ visibility: 'off' }] },
      ],
    });
    mapInst.current = map;

    google.maps.event.addListenerOnce(map, 'tilesloaded', () => {
      setStatus('ready');
    });

    // Fallback si tilesloaded ne fire pas
    setTimeout(() => setStatus(s => s === 'loading' ? 'ready' : s), 3000);

    // Marqueurs
    new google.maps.Marker({
      position: pickup, map,
      icon: { path: google.maps.SymbolPath.CIRCLE, scale: 10, fillColor: '#22c55e', fillOpacity: 1, strokeColor: '#fff', strokeWeight: 2 },
      title: pickup.label,
    });

    new google.maps.Marker({
      position: delivery, map,
      icon: { path: google.maps.SymbolPath.CIRCLE, scale: 10, fillColor: '#B8860B', fillOpacity: 1, strokeColor: '#fff', strokeWeight: 2 },
      title: delivery.label,
    });

    // Livreur
    courierMk.current = new google.maps.Marker({
      position: courierPos ?? pickup, map,
      icon: {
        url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(
          '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><circle cx="20" cy="20" r="18" fill="#22c55e" stroke="#fff" stroke-width="3"/><text x="20" y="27" text-anchor="middle" fill="white" font-size="20">🏍</text></svg>'
        ),
        scaledSize: new google.maps.Size(40, 40),
        anchor: new google.maps.Point(20, 20),
      },
      title: courierName, zIndex: 999,
    });

    // Ligne directe
    const line = [
      new google.maps.LatLng(pickup.lat, pickup.lng),
      new google.maps.LatLng(delivery.lat, delivery.lng),
    ];
    new google.maps.Polyline({
      path: line, map,
      strokeColor: '#B8860B', strokeWeight: 4, strokeOpacity: 0.7, geodesic: true,
    });

    // Essayer Directions pour route réelle
    try {
      new google.maps.DirectionsService().route(
        { origin: pickup, destination: delivery, travelMode: google.maps.TravelMode.DRIVING },
        (result, s) => {
          if (s === 'OK' && result) {
            new google.maps.DirectionsRenderer({ map, suppressMarkers: true, polylineOptions: { strokeColor: '#B8860B', strokeWeight: 5, strokeOpacity: 0.9 } })
              .setDirections(result);
            routePts.current = result.routes[0].overview_path;
          } else {
            routePts.current = line;
          }
          startAnim();
        }
      );
    } catch {
      routePts.current = line;
      startAnim();
    }

    // Fit bounds
    const bounds = new google.maps.LatLngBounds();
    bounds.extend(pickup);
    bounds.extend(delivery);
    map.fitBounds(bounds, 60);
  };

  const startAnim = () => {
    const animate = () => {
      const pts = routePts.current;
      if (pts.length < 2) { animFrame.current = requestAnimationFrame(animate); return; }
      progress.current = (progress.current + 0.0006) % 1;
      const idx = Math.floor(progress.current * (pts.length - 1));
      const t   = (progress.current * (pts.length - 1)) - idx;
      const p1  = pts[Math.min(idx, pts.length - 1)];
      const p2  = pts[Math.min(idx + 1, pts.length - 1)];
      courierMk.current?.setPosition(
        new google.maps.LatLng(lerp(p1.lat(), p2.lat(), t), lerp(p1.lng(), p2.lng(), t))
      );
      animFrame.current = requestAnimationFrame(animate);
    };
    animFrame.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    if (!mounted) return;
    if (!API_KEY) { setStatus('error'); setErrMsg('Clé API manquante'); return; }

    // Polling : attend que google.maps ET mapRef soient tous les deux prêts
    const poll = setInterval(() => {
      if (window.google?.maps && mapRef.current && !mapInst.current) {
        clearInterval(poll);
        initMap();
      }
    }, 200);

    // Charger le script si pas encore fait
    if (!window.google?.maps && !document.getElementById('gmaps-script')) {
      const s = document.createElement('script');
      s.id = 'gmaps-script';
      s.src = `https://maps.googleapis.com/maps/api/js?key=${API_KEY}&language=fr`;
      s.async = true;
      s.defer = true;
      s.onerror = () => { clearInterval(poll); setStatus('error'); setErrMsg('Impossible de charger Google Maps'); };
      document.head.appendChild(s);
    }

    const timeout = setTimeout(() => {
      clearInterval(poll);
      if (!mapInst.current) { setStatus('error'); setErrMsg('La carte n\'a pas pu se charger'); }
    }, 15000);

    return () => { clearInterval(poll); clearTimeout(timeout); cancelAnimationFrame(animFrame.current); };
  }, [mounted]);

  if (!mounted) return null;

  const spinner = (
    <div style={{ position: 'absolute', inset: 0, zIndex: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#F0F0F0' }}>
      <div style={{ width: 32, height: 32, border: '3px solid #DDD', borderTopColor: '#B8860B', borderRadius: '50%', animation: 'mapspin .8s linear infinite' }} />
      <style>{`@keyframes mapspin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );

  const errorFallback = (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#F7F7F7', gap: 12, padding: 24 }}>
      <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="#B8860B" strokeWidth="1.5">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
        <circle cx="12" cy="9" r="2.5" />
      </svg>
      <p style={{ color: '#555', fontSize: 13, textAlign: 'center' }}>{errMsg}</p>
    </div>
  );

  // Plein écran : on remplit tout le parent
  if (fullScreen) {
    return (
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 0 }}>
        {status === 'loading' && spinner}
        {status === 'error' && errorFallback}
        <div ref={mapRef} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }} />
      </div>
    );
  }

  return (
    <div style={{ position: 'relative', width: '100%', height: 260, borderRadius: 16, overflow: 'hidden' }}>
      {status === 'loading' && spinner}
      {status === 'error' && errorFallback}
      <div ref={mapRef} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }} />
    </div>
  );
}
