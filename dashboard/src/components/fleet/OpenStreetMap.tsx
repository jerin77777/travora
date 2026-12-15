'use client';

import React, { useEffect, useRef } from 'react';
import L from 'leaflet';

export interface MapMarker {
  id: string;
  lat: number;
  lng: number;
  label: string;
  sublabel?: string;
  status?: 'Active' | 'On Tour' | 'In service' | 'Unavailable';
  heading?: number;
}

interface OpenStreetMapProps {
  center?: [number, number];
  zoom?: number;
  markers?: MapMarker[];
  polyline?: [number, number][];
  height?: string;
  onMarkerClick?: (id: string) => void;
}

export function OpenStreetMap({
  center = [48.1351, 11.582],
  zoom = 11,
  markers = [],
  polyline = [],
  height = '340px',
  onMarkerClick,
}: OpenStreetMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center,
      zoom,
      zoomControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    const layerGroup = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;
    layerGroupRef.current = layerGroup;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      layerGroupRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapInstanceRef.current;
    const layerGroup = layerGroupRef.current;
    if (!map || !layerGroup) return;

    layerGroup.clearLayers();

    if (polyline.length > 1) {
      L.polyline(polyline, {
        color: '#047857',
        weight: 4,
        opacity: 0.85,
        dashArray: '6 4',
      }).addTo(layerGroup);
    }

    markers.forEach((m) => {
      const color =
        m.status === 'On Tour'
          ? '#2563eb'
          : m.status === 'In service'
            ? '#d97706'
            : m.status === 'Unavailable'
              ? '#dc2626'
              : '#047857';

      const icon = L.divIcon({
        className: 'travora-map-marker',
        html: `<div style="width:16px;height:16px;border-radius:50%;background:${color};border:3px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,0.35);"></div>`,
        iconSize: [16, 16],
        iconAnchor: [8, 8],
      });

      const marker = L.marker([m.lat, m.lng], { icon }).addTo(layerGroup);
      marker.bindPopup(
        `<div style="font-family:sans-serif;min-width:140px;">
          <strong style="font-size:13px;">${m.label}</strong>
          ${m.sublabel ? `<div style="font-size:11px;color:#64748b;margin-top:2px;">${m.sublabel}</div>` : ''}
        </div>`
      );
      if (onMarkerClick) {
        marker.on('click', () => onMarkerClick(m.id));
      }
    });

    if (polyline.length > 1) {
      map.fitBounds(L.latLngBounds(polyline), {
        padding: [44, 44],
        maxZoom: 14,
        animate: true,
      });
    } else if (markers.length > 1) {
      map.fitBounds(
        L.latLngBounds(markers.map((m) => [m.lat, m.lng] as [number, number])),
        { padding: [44, 44], maxZoom: 14, animate: true }
      );
    } else if (markers.length === 1) {
      map.setView([markers[0].lat, markers[0].lng], zoom, { animate: true });
    }
  }, [markers, polyline, zoom, onMarkerClick]);

  return (
    <div
      ref={mapContainerRef}
      style={{ height, width: '100%' }}
      className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800"
    />
  );
}
