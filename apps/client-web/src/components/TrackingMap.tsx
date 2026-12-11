'use client';

import { useEffect, useRef, useState } from 'react';

const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY!;

const DARK_STYLE = [
  { elementType: 'geometry',           stylers: [{ color: '#1a1a2e' }] },
  { elementType: 'labels.text.fill',   stylers: [{ color: '#8a8a9a' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#0d0d1a' }] },
  { featureType: 'road',              elementType: 'geometry',       stylers: [{ color: '#2d2d44' }] },
  { featureType: 'road.highway',      elementType: 'geometry',       stylers: [{ color: '#3d3d5c' }] },
  { featureType: 'water',             elementType: 'geometry',       stylers: [{ color: '#0d1b2a' }] },
  { featureType: 'poi',               stylers: [{ visibility: 'off' }] },
  { featureType: 'transit',           stylers: [{ visibility: 'off' }] },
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

  const [live, setLive] = useState(false);

  const initMap = () => {
    if (!mapRef.current) return;

    const center = { lat: lerp(pickup.lat, delivery.lat, 0.5), lng: lerp(pickup.lng, delivery.lng, 0.5) };

    const map = new window.google.maps.Map(mapRef.current, {
      center,
      zoom: 14,
      mapTypeId: 'roadmap',
      styles: DARK_STYLE,
      disableDefaultUI: true,
      gestureHandling: fullScreen ? 'greedy' : 'cooperative',
      zoomControl: true,
    });
    mapObj.current = map;

    // Marqueur collecte (vert)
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

    // Marqueur livraison (or)
    new window.google.maps.Marker({
      position: delivery,
      map,
      icon: {
        path: window.google.maps.SymbolPath.CIRCLE,
        scale: 10,
        fillColor: '#C8A04A',
        fillOpacity: 1,
        strokeColor: '#fff',
        strokeWeight: 2,
      },
      title: delivery.label,
    });

    // Marqueur livreur (animated)
    courierMarker.current = new window.google.maps.Marker({
      position: courierPos ?? pickup,
      map,
      icon: {
        url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
          <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">
            <circle cx="20" cy="20" r="18" fill="#22c55e" stroke="white" stroke-width="3"/>
            <path d="M11 25a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm18 0a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm-16-6h6l3-6 3 6h6" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/
          </svg>
        `),
        scaledSize: new window.google.maps.Size(40, 40),
        anchor: new window.google.maps.Point(20, 20),
      },
      title: courierName,
      zIndex: 999,
    });

    // Calculer itinéraire + récupérer les points pour animation
    const svc      = new window.google.maps.DirectionsService();
    const renderer = new window.google.maps.DirectionsRenderer({
      map,
      suppressMarkers: true,
      polylineOptions: {
        strokeColor: '#C8A04A',
        strokeWeight: 4,
        strokeOpacity: 0.7,
      },
    });

    svc.route({
      origin: pickup,
      destination: delivery,
      travelMode: window.google.maps.TravelMode.DRIVING,
    }, (result, status) => {
      if (status === 'OK' && result) {
        renderer.setDirections(result);
        // Extraire tous les points de la route
        const path = result.routes[0].overview_path;
        routePoints.current = path;
        setLive(true);
        startAnimation(map);
      }
    });
  };

  const startAnimation = (map: google.maps.Map) => {
    const SPEED = 0.0008; // vitesse de déplacement simulé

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
    const start = () => initMap();

    if (window.google?.maps) { start(); return; }

    const existing = document.getElementById('gmaps-script');
    if (existing) { existing.addEventListener('load', start); return; }

    const script = document.createElement('script');
    script.id = 'gmaps-script';
    script.src = `https://maps.googleapis.com/maps/api/js?key=${API_KEY}&language=fr`;
    script.async = true;
    script.defer = true;
    script.onload = start;
    document.head.appendChild(script);

    return () => {
      cancelAnimationFrame(animFrame.current);
    };
  }, []);

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-0">
        <div ref={mapRef} style={{ width: '100%', height: '100%' }} />
      </div>
    );
  }

  return (
    <div className="relative w-full" style={{ height: 260 }}>
      <div ref={mapRef} style={{ width: '100%', height: '100%', borderRadius: 16 }} />

      {/* Badge live */}
      {live && (
        <div className="absolute top-3 left-3 bg-green-500/90 backdrop-blur rounded-full px-3 py-1.5 flex items-center gap-1.5 pointer-events-none">
          <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
          <span className="text-white text-xs font-bold">EN DIRECT</span>
        </div>
      )}

      {/* ETA */}
      {eta && (
        <div className="absolute top-3 right-3 bg-sav-bg/90 backdrop-blur rounded-xl px-3 py-2 pointer-events-none text-right">
          <p className="text-xs text-sav-text-muted">Arrivée estimée</p>
          <p className="text-sm font-black text-sav-gold">{eta}</p>
        </div>
      )}

      {/* Légende */}
      <div className="absolute bottom-3 left-3 right-3 flex justify-center gap-4 pointer-events-none">
        <div className="bg-sav-bg/85 backdrop-blur rounded-full px-4 py-1.5 flex gap-4">
          <span className="text-xs text-sav-text-muted flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-green-400 inline-block" /> Collecte
          </span>
          <span className="text-xs text-sav-text-muted flex items-center gap-1.5">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M15 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm-3 11.5V14l-3-3 4-3 2 3h3"/></svg> {courierName}
          </span>
          <span className="text-xs text-sav-text-muted flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-sav-gold inline-block" /> Livraison
          </span>
        </div>
      </div>
    </div>
  );
}
