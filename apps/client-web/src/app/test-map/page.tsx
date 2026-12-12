'use client';

import { useEffect, useRef, useState } from 'react';

export default function TestMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const [log, setLog] = useState<string[]>([]);

  const addLog = (msg: string) => setLog(prev => [...prev, `${new Date().toLocaleTimeString()} - ${msg}`]);

  useEffect(() => {
    addLog('Page montée');
    addLog(`API_KEY: ${process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY ? 'PRESENT (' + process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY.substring(0, 10) + '...)' : 'MANQUANTE'}`);
    addLog(`mapRef: ${mapRef.current ? 'OK' : 'NULL'}`);

    if (mapRef.current) {
      const rect = mapRef.current.getBoundingClientRect();
      addLog(`Dimensions div: ${rect.width}x${rect.height}`);
    }

    const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY;
    if (!key) { addLog('ERREUR: Pas de clé API'); return; }

    if (window.google?.maps) {
      addLog('Google Maps déjà chargé, init...');
      createMap();
      return;
    }

    addLog('Chargement du script Google Maps...');
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${key}&language=fr`;
    script.async = true;
    script.onload = () => {
      addLog('Script chargé!');
      addLog(`google.maps disponible: ${!!window.google?.maps}`);
      createMap();
    };
    script.onerror = (e) => {
      addLog(`ERREUR chargement script: ${e}`);
    };
    document.head.appendChild(script);
  }, []);

  function createMap() {
    if (!mapRef.current) { addLog('ERREUR: mapRef.current est null'); return; }
    const rect = mapRef.current.getBoundingClientRect();
    addLog(`Dimensions avant Map(): ${rect.width}x${rect.height}`);

    try {
      const map = new google.maps.Map(mapRef.current, {
        center: { lat: 6.7472, lng: -7.3510 },
        zoom: 14,
      });
      addLog('Map() créée avec succès');

      google.maps.event.addListenerOnce(map, 'tilesloaded', () => {
        addLog('TILES LOADED - La carte est visible!');
      });

      google.maps.event.addListenerOnce(map, 'idle', () => {
        addLog('MAP IDLE - Premier rendu terminé');
      });

      new google.maps.Marker({
        position: { lat: 6.7472, lng: -7.3510 },
        map,
        title: 'Duékoué',
      });
      addLog('Marker ajouté');

    } catch (e: any) {
      addLog(`ERREUR Map(): ${e.message}`);
    }
  }

  return (
    <div style={{ padding: 16, fontFamily: 'monospace', fontSize: 12 }}>
      <h1 style={{ fontSize: 18, marginBottom: 12 }}>Test Google Maps</h1>

      <div
        ref={mapRef}
        style={{
          width: '100%',
          height: 400,
          border: '3px solid red',
          background: '#eee',
          marginBottom: 16,
        }}
      />

      <div style={{ background: '#111', color: '#0f0', padding: 12, borderRadius: 8, maxHeight: 300, overflow: 'auto' }}>
        <p style={{ fontWeight: 'bold', marginBottom: 8 }}>Console:</p>
        {log.map((l, i) => (
          <p key={i} style={{ margin: '2px 0', fontSize: 11 }}>{l}</p>
        ))}
        {log.length === 0 && <p>Chargement...</p>}
      </div>
    </div>
  );
}
