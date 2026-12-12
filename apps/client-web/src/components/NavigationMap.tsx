'use client';

import { useEffect, useRef, useState } from 'react';

const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY!;
const FALLBACK = { lat: 6.7442, lng: -7.3497 };

const DARK_STYLE = [
  { elementType: 'geometry',           stylers: [{ color: '#1a1a2e' }] },
  { elementType: 'labels.text.fill',   stylers: [{ color: '#8a8a9a' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#0d0d1a' }] },
  { featureType: 'road',               elementType: 'geometry',       stylers: [{ color: '#2d2d44' }] },
  { featureType: 'road.highway',       elementType: 'geometry',       stylers: [{ color: '#3d3d5c' }] },
  { featureType: 'road',               elementType: 'labels.text.fill', stylers: [{ color: '#6b7280' }] },
  { featureType: 'water',              elementType: 'geometry',       stylers: [{ color: '#0d1b2a' }] },
  { featureType: 'poi',                stylers: [{ visibility: 'off' }] },
  { featureType: 'transit',            stylers: [{ visibility: 'off' }] },
];

const MANEUVER_ICONS: Record<string, string> = {
  'turn-right': '↪', 'turn-left': '↩',
  'turn-slight-right': '↗', 'turn-slight-left': '↖',
  'turn-sharp-right': '↪', 'turn-sharp-left': '↩',
  'straight': '↑', 'ramp-right': '↗', 'ramp-left': '↖',
  'merge': '↑', 'uturn-right': '↩', 'uturn-left': '↩', '': '↑',
};

function stripHtml(s: string) { return s.replace(/<[^>]*>/g, ''); }

function getBearing(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const r = Math.PI / 180;
  const φ1 = a.lat * r, φ2 = b.lat * r, Δλ = (b.lng - a.lng) * r;
  return (Math.atan2(Math.sin(Δλ) * Math.cos(φ2), Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(Δλ)) * 180 / Math.PI + 360) % 360;
}

interface RouteStep { instruction: string; distance: string; maneuver: string; }

interface Props {
  destination: { lat: number; lng: number; label: string };
  stepLabel: string;
}

const MOTO_SVG = encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48"><circle cx="24" cy="24" r="22" fill="#22c55e" stroke="white" stroke-width="3"/><path d="M16 30a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm16 0a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm-14-6h4l3-6 3 6h4" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
);

export function NavigationMap({ destination, stepLabel }: Props) {
  /* single map div ref — NEVER destroyed */
  const mapDivRef = useRef<HTMLDivElement>(null);
  const gMap      = useRef<google.maps.Map | null>(null);
  const mkMe      = useRef<google.maps.Marker | null>(null);
  const mkDest    = useRef<google.maps.Marker | null>(null);
  const rdr       = useRef<google.maps.DirectionsRenderer | null>(null);
  const watchId   = useRef<number | null>(null);
  const lastPos   = useRef(FALLBACK);
  const destRef   = useRef(destination);
  destRef.current = destination;

  const [mode,    setMode]    = useState<'overview' | 'nav'>('overview');
  const [eta,     setEta]     = useState<string | null>(null);
  const [dist,    setDist]    = useState<string | null>(null);
  const [arrival, setArrival] = useState<string | null>(null);
  const [steps,   setSteps]   = useState<RouteStep[]>([]);
  const [gpsErr,  setGpsErr]  = useState(false);

  /* ── route calculation ── */
  function doRoute(m: google.maps.Map, r: google.maps.DirectionsRenderer, from: { lat: number; lng: number }, to: { lat: number; lng: number }, fit: boolean) {
    new window.google.maps.DirectionsService().route(
      { origin: from, destination: to, travelMode: window.google.maps.TravelMode.DRIVING },
      (res, status) => {
        if (status !== 'OK' || !res) return;
        r.setDirections(res);
        const leg = res.routes[0].legs[0];
        setEta(leg.duration?.text ?? null);
        setDist(leg.distance?.text ?? null);
        const secs = leg.duration?.value ?? 0;
        setArrival(new Date(Date.now() + secs * 1000).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }));
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        setSteps(leg.steps.map((s: any) => ({
          instruction: stripHtml(s.instructions),
          distance: s.distance?.text ?? '',
          maneuver: s.maneuver ?? '',
        })));
        if (fit) {
          const b = new window.google.maps.LatLngBounds();
          b.extend(from); b.extend(to);
          m.fitBounds(b, 60);
        }
      },
    );
  }

  /* ── create map ONCE ── */
  function initMap(pos: { lat: number; lng: number }) {
    if (!mapDivRef.current || gMap.current) return;

    const m = new window.google.maps.Map(mapDivRef.current, {
      center: pos, zoom: 14, styles: DARK_STYLE,
      disableDefaultUI: true, gestureHandling: 'cooperative', zoomControl: true,
    });
    gMap.current = m;

    mkMe.current = new window.google.maps.Marker({
      position: pos, map: m,
      icon: { path: window.google.maps.SymbolPath.CIRCLE, scale: 8, fillColor: '#22c55e', fillOpacity: 1, strokeColor: '#fff', strokeWeight: 2 },
      zIndex: 999,
    });

    mkDest.current = new window.google.maps.Marker({
      position: destRef.current, map: m,
      icon: { path: window.google.maps.SymbolPath.CIRCLE, scale: 10, fillColor: '#C8A04A', fillOpacity: 1, strokeColor: '#fff', strokeWeight: 2 },
    });

    rdr.current = new window.google.maps.DirectionsRenderer({
      map: m, suppressMarkers: true,
      polylineOptions: { strokeColor: '#C8A04A', strokeWeight: 5, strokeOpacity: 0.85 },
    });

    doRoute(m, rdr.current, pos, destRef.current, true);
  }

  /* ── switch to navigation mode ── */
  function enterNav() {
    setMode('nav');
    setTimeout(() => {
      const m = gMap.current;
      if (!m) return;
      window.google.maps.event.trigger(m, 'resize');
      m.setZoom(17);
      m.setTilt(45);
      m.setHeading(getBearing(lastPos.current, destRef.current));
      m.panTo(lastPos.current);
      m.setOptions({ gestureHandling: 'greedy', zoomControl: false });

      mkMe.current?.setIcon({
        url: `data:image/svg+xml;charset=UTF-8,${MOTO_SVG}`,
        scaledSize: new window.google.maps.Size(48, 48),
        anchor: new window.google.maps.Point(24, 24),
      });

      rdr.current?.setMap(null);
      rdr.current = new window.google.maps.DirectionsRenderer({
        map: m, suppressMarkers: true,
        polylineOptions: { strokeColor: '#22c55e', strokeWeight: 6, strokeOpacity: 0.9 },
      });
      doRoute(m, rdr.current, lastPos.current, destRef.current, false);
    }, 200);
  }

  /* ── switch back to overview ── */
  function exitNav() {
    setMode('overview');
    setTimeout(() => {
      const m = gMap.current;
      if (!m) return;
      window.google.maps.event.trigger(m, 'resize');
      m.setZoom(14);
      m.setTilt(0);
      m.setHeading(0);
      m.setOptions({ gestureHandling: 'cooperative', zoomControl: true });

      mkMe.current?.setIcon({
        path: window.google.maps.SymbolPath.CIRCLE,
        scale: 8, fillColor: '#22c55e', fillOpacity: 1, strokeColor: '#fff', strokeWeight: 2,
      });

      rdr.current?.setMap(null);
      rdr.current = new window.google.maps.DirectionsRenderer({
        map: m, suppressMarkers: true,
        polylineOptions: { strokeColor: '#C8A04A', strokeWeight: 5, strokeOpacity: 0.85 },
      });
      doRoute(m, rdr.current, lastPos.current, destRef.current, true);
    }, 200);
  }

  /* ── GPS + load Google Maps ── */
  useEffect(() => {
    const start = () => {
      if (!('geolocation' in navigator)) { setGpsErr(true); initMap(FALLBACK); return; }
      navigator.geolocation.getCurrentPosition(
        gp => {
          const p = { lat: gp.coords.latitude, lng: gp.coords.longitude };
          lastPos.current = p;
          initMap(p);
          watchId.current = navigator.geolocation.watchPosition(
            gp2 => {
              const p2 = { lat: gp2.coords.latitude, lng: gp2.coords.longitude };
              if (gMap.current && mkMe.current) {
                mkMe.current.setPosition(p2);
                gMap.current.panTo(p2);
                if (gMap.current!.getTilt()! > 0) {
                  gMap.current!.setHeading(getBearing(lastPos.current, p2));
                }
              }
              lastPos.current = p2;
            },
            () => {},
            { enableHighAccuracy: true, maximumAge: 3000, timeout: 10000 },
          );
        },
        () => { setGpsErr(true); initMap(FALLBACK); },
        { enableHighAccuracy: true, timeout: 8000 },
      );
    };

    if ((window as any).google?.maps) { start(); return; }
    const ex = document.getElementById('gmaps-script');
    if (ex) { ex.addEventListener('load', start); return; }
    const sc = document.createElement('script');
    sc.id = 'gmaps-script'; sc.async = true; sc.defer = true;
    sc.src = `https://maps.googleapis.com/maps/api/js?key=${API_KEY}&language=fr`;
    sc.onload = start;
    document.head.appendChild(sc);
    return () => { if (watchId.current !== null) navigator.geolocation.clearWatch(watchId.current); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ── update when destination changes ── */
  useEffect(() => {
    if (!gMap.current || !rdr.current || !mkDest.current) return;
    mkDest.current.setPosition(destination);
    doRoute(gMap.current, rdr.current, lastPos.current, destination, mode === 'overview');
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [destination.lat, destination.lng]);

  /* ══════════════════════════════════════════════════════════
     RENDER — single tree, same map div, style changes only
     ══════════════════════════════════════════════════════════ */
  const isNav = mode === 'nav';

  return (
    <div
      style={isNav ? {
        position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
        zIndex: 9999, display: 'flex', flexDirection: 'column', background: '#0a0a14',
      } : {}}
    >
      {/* ── Header instructions (hidden in overview) ── */}
      <div
        key="header"
        style={{
          display: isNav ? 'block' : 'none',
          background: '#166534',
          padding: '44px 16px 14px',
          borderBottom: '3px solid #22c55e',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
          <div style={{
            width: 48, height: 48, flexShrink: 0,
            background: 'rgba(255,255,255,0.15)', borderRadius: 12,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 26, color: 'white',
          }}>
            {MANEUVER_ICONS[steps[0]?.maneuver ?? ''] ?? '↑'}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ color: 'white', fontWeight: 800, fontSize: 17, lineHeight: 1.3 }}>
              {steps[0]?.instruction || destination.label}
            </div>
            {steps[1] && (
              <div style={{ color: '#bbf7d0', fontSize: 13, marginTop: 4 }}>
                Puis {MANEUVER_ICONS[steps[1].maneuver] ?? '↑'} {steps[1].instruction}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Map div — ALWAYS the same DOM element ── */}
      <div
        key="map"
        ref={mapDivRef}
        style={isNav
          ? { flex: 1, minHeight: 0 }
          : { height: 260, borderRadius: 16, overflow: 'hidden', background: '#1a1a2e' }
        }
      />

      {/* ── Bottom: Nav footer OR Overview info bar ── */}
      {isNav ? (
        <div
          key="nav-footer"
          style={{
            background: '#0a0a14', borderTop: '1px solid #1e1e30',
            padding: '14px 20px 24px',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ color: '#C8A04A', fontWeight: 900, fontSize: 32, lineHeight: 1 }}>
              {eta ?? '…'}
            </div>
            <div style={{ color: '#6b7280', fontSize: 13, marginTop: 2 }}>
              {dist}{arrival ? ` · ${arrival}` : ''}
            </div>
          </div>
          <button
            onClick={exitNav}
            style={{
              background: '#ef4444', color: 'white', border: 'none', borderRadius: 50,
              padding: '14px 26px', fontWeight: 700, fontSize: 16, cursor: 'pointer',
            }}
          >
            Quitter
          </button>
        </div>
      ) : (
        <div
          key="overview-footer"
          style={{
            background: '#131320', border: '1px solid #2a2a3a', borderRadius: 16,
            padding: '14px 18px', marginTop: 10,
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12,
          }}
        >
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ color: 'white', fontWeight: 700, fontSize: 14, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {destination.label}
            </div>
            {dist && eta ? (
              <div style={{ color: '#6b7280', fontSize: 12, marginTop: 2 }}>{dist} · {eta}</div>
            ) : (
              <div style={{ color: '#4b5563', fontSize: 12, marginTop: 2 }}>Calcul en cours…</div>
            )}
          </div>
          <button
            onClick={enterNav}
            style={{
              flexShrink: 0,
              background: '#22c55e', color: 'white', border: 'none', borderRadius: 50,
              padding: '12px 22px', fontWeight: 700, fontSize: 15, cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 6,
            }}
          >
            <span>▶</span> Démarrer
          </button>
        </div>
      )}

      {/* GPS error (overview only) */}
      {!isNav && gpsErr && (
        <div style={{ marginTop: 6, padding: '8px 12px', background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.25)', borderRadius: 10 }}>
          <span style={{ color: '#fbbf24', fontSize: 12 }}>GPS non disponible — position simulée</span>
        </div>
      )}
    </div>
  );
}
