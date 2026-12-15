'use client';

import React, { useEffect, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import type { GeoCoordinates } from './LocationSearchInput';
import type { MapMarker } from './OpenStreetMap';

const OpenStreetMap = dynamic(
  () => import('./OpenStreetMap').then((mod) => mod.OpenStreetMap),
  { ssr: false }
);

interface TripRoutePreviewMapProps {
  pickupLabel: string;
  dropoffLabel: string;
  pickupCoords: GeoCoordinates | null;
  dropoffCoords: GeoCoordinates | null;
}

export function TripRoutePreviewMap({
  pickupLabel,
  dropoffLabel,
  pickupCoords,
  dropoffCoords,
}: TripRoutePreviewMapProps) {
  const [routePolyline, setRoutePolyline] = useState<[number, number][]>([]);
  const [routeMeta, setRouteMeta] = useState<{ distanceKm: number; durationMin: number } | null>(null);

  useEffect(() => {
    if (!pickupCoords || !dropoffCoords) {
      setRoutePolyline([]);
      setRouteMeta(null);
      return;
    }

    let cancelled = false;
    const fetchRoute = async () => {
      try {
        const url = `https://router.project-osrm.org/route/v1/driving/${pickupCoords.lng},${pickupCoords.lat};${dropoffCoords.lng},${dropoffCoords.lat}?overview=full&geometries=geojson`;
        const res = await fetch(url);
        if (res.ok) {
          const data = (await res.json()) as {
            routes?: Array<{
              distance: number;
              duration: number;
              geometry?: { coordinates?: [number, number][] };
            }>;
          };
          const route = data.routes?.[0];
          if (route && !cancelled) {
            const coords = (route.geometry?.coordinates || []).map(
              ([lng, lat]) => [lat, lng] as [number, number]
            );
            setRoutePolyline(
              coords.length > 1
                ? coords
                : [
                    [pickupCoords.lat, pickupCoords.lng],
                    [dropoffCoords.lat, dropoffCoords.lng],
                  ]
            );
            setRouteMeta({
              distanceKm: route.distance / 1000,
              durationMin: Math.round(route.duration / 60),
            });
            return;
          }
        }
      } catch {
        // fallback to direct line
      }

      if (!cancelled) {
        setRoutePolyline([
          [pickupCoords.lat, pickupCoords.lng],
          [dropoffCoords.lat, dropoffCoords.lng],
        ]);
        setRouteMeta(null);
      }
    };

    fetchRoute();
    return () => {
      cancelled = true;
    };
  }, [pickupCoords, dropoffCoords]);

  const markers: MapMarker[] = useMemo(() => {
    const list: MapMarker[] = [];
    if (pickupCoords) {
      list.push({
        id: 'pickup',
        lat: pickupCoords.lat,
        lng: pickupCoords.lng,
        label: `Pickup: ${pickupLabel || 'Origin'}`,
        sublabel: `${pickupCoords.lat.toFixed(4)}, ${pickupCoords.lng.toFixed(4)}`,
        status: 'Active',
      });
    }
    if (dropoffCoords) {
      list.push({
        id: 'dropoff',
        lat: dropoffCoords.lat,
        lng: dropoffCoords.lng,
        label: `Dropoff: ${dropoffLabel || 'Destination'}`,
        sublabel: `${dropoffCoords.lat.toFixed(4)}, ${dropoffCoords.lng.toFixed(4)}`,
        status: 'Unavailable',
      });
    }
    return list;
  }, [pickupCoords, dropoffCoords, pickupLabel, dropoffLabel]);

  const center: [number, number] = useMemo(() => {
    if (pickupCoords && dropoffCoords) {
      return [
        (pickupCoords.lat + dropoffCoords.lat) / 2,
        (pickupCoords.lng + dropoffCoords.lng) / 2,
      ];
    }
    if (pickupCoords) return [pickupCoords.lat, pickupCoords.lng];
    if (dropoffCoords) return [dropoffCoords.lat, dropoffCoords.lng];
    return [48.1351, 11.582];
  }, [pickupCoords, dropoffCoords]);

  if (!pickupCoords && !dropoffCoords) {
    return (
      <div className="flex h-32 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-4 text-center text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-800/30 dark:text-slate-400">
        Select a Pickup and Dropoff location from the search dropdown to preview the route on the map.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-3.5 py-2 text-xs dark:border-slate-800 dark:bg-slate-800/60">
        <span className="font-semibold text-slate-700 dark:text-slate-200">
          Trip Route Map Preview
        </span>
        {routeMeta ? (
          <span className="font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
            {routeMeta.distanceKm.toFixed(1)} km • ~{routeMeta.durationMin} min
          </span>
        ) : (
          <span className="text-[11px] text-slate-500">
            {pickupCoords && dropoffCoords ? 'Calculating route...' : 'Select both points for route'}
          </span>
        )}
      </div>
      <OpenStreetMap
        center={center}
        zoom={pickupCoords && dropoffCoords ? 8 : 12}
        markers={markers}
        polyline={routePolyline}
        height="210px"
      />
    </div>
  );
}
