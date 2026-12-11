'use client';

import { useEffect, useRef } from 'react';

interface MapMarker {
  lat: number;
  lng: number;
  label?: string;
  color?: 'green' | 'gold' | 'blue';
}

interface GoogleMapProps {
  center?: { lat: number; lng: number };
  zoom?: number;
  markers?: MapMarker[];
  drawRoute?: boolean;
  className?: string;
}

const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY!;

// Duékoué, Côte d'Ivoire
const DUEKOUE_CENTER = { lat: 6.7442, lng: -7.3497 };

const MARKER_COLORS = {
  green: '#22c55e',
  gold: '#C8A04A',
  blue: '#3b82f6',
};

export function GoogleMapEmbed({ center, zoom = 14, markers = [], drawRoute = false, className = '' }: GoogleMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<google.maps.Map | null>(null);
  const markersRef = useRef<google.maps.Marker[]>([]);

  useEffect(() => {
    if (!mapRef.current) return;

    const loadMap = () => {
      const mapCenter = center ?? DUEKOUE_CENTER;

      const map = new window.google.maps.Map(mapRef.current!, {
        center: mapCenter,
        zoom,
        mapTypeId: 'roadmap',
        styles: [
          { elementType: 'geometry', stylers: [{ color: '#1a1a1a' }] },
          { elementType: 'labels.text.fill', stylers: [{ color: '#a0a0a0' }] },
          { elementType: 'labels.text.stroke', stylers: [{ color: '#0a0a0a' }] },
          { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#2a2a2a' }] },
          { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#3a3a3a' }] },
          { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#0d1b2a' }] },
          { featureType: 'poi', stylers: [{ visibility: 'off' }] },
          { featureType: 'transit', stylers: [{ visibility: 'off' }] },
        ],
        disableDefaultUI: true,
        zoomControl: true,
        gestureHandling: 'cooperative',
      });

      mapInstanceRef.current = map;

      // Place markers
      markersRef.current = markers.map((m) => {
        const color = MARKER_COLORS[m.color ?? 'gold'];
        const marker = new window.google.maps.Marker({
          position: { lat: m.lat, lng: m.lng },
          map,
          label: m.label ? {
            text: m.label,
            color: '#fff',
            fontWeight: 'bold',
            fontSize: '12px',
          } : undefined,
          icon: {
            path: window.google.maps.SymbolPath.CIRCLE,
            scale: 10,
            fillColor: color,
            fillOpacity: 1,
            strokeColor: '#fff',
            strokeWeight: 2,
          },
        });
        return marker;
      });

      // Draw route between first and last marker
      if (drawRoute && markers.length >= 2) {
        const directionsService = new window.google.maps.DirectionsService();
        const directionsRenderer = new window.google.maps.DirectionsRenderer({
          map,
          suppressMarkers: true,
          polylineOptions: {
            strokeColor: '#C8A04A',
            strokeWeight: 4,
            strokeOpacity: 0.8,
          },
        });

        directionsService.route({
          origin: { lat: markers[0].lat, lng: markers[0].lng },
          destination: { lat: markers[markers.length - 1].lat, lng: markers[markers.length - 1].lng },
          travelMode: window.google.maps.TravelMode.DRIVING,
        }, (result, status) => {
          if (status === 'OK' && result) {
            directionsRenderer.setDirections(result);
          }
        });
      }
    };

    if (window.google?.maps) {
      loadMap();
      return;
    }

    // Load script if not already loaded
    const existing = document.getElementById('gmaps-script');
    if (existing) {
      existing.addEventListener('load', loadMap);
      return;
    }

    const script = document.createElement('script');
    script.id = 'gmaps-script';
    script.src = `https://maps.googleapis.com/maps/api/js?key=${API_KEY}&language=fr`;
    script.async = true;
    script.defer = true;
    script.onload = loadMap;
    document.head.appendChild(script);

    return () => {
      markersRef.current.forEach(m => m.setMap(null));
    };
  }, [center, zoom, markers, drawRoute]);

  return (
    <div
      ref={mapRef}
      className={className}
      style={{ width: '100%', borderRadius: 16, overflow: 'hidden' }}
    />
  );
}
