'use client';

import React, { useState, useEffect, useMemo } from 'react';
import dynamic from 'next/dynamic';
import type { Vehicle, TripTour, Driver } from '@/types/fleet';
import { Truck01, Users01, TrendUp01, Compass01, Plus } from '@untitledui/icons';
import { MetricCard } from '@/components/ui/MetricCard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

const OpenStreetMap = dynamic(
  () => import('./OpenStreetMap').then((mod) => mod.OpenStreetMap),
  { ssr: false, loading: () => <div className="h-[340px] w-full animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800" /> }
);

interface OverviewViewProps {
  vehicles: Vehicle[];
  tours: TripTour[];
  drivers: Driver[];
  onSelectVehicle: (v: Vehicle) => void;
  onOpenAddTourModal: () => void;
}

const CITY_COORDS: Record<string, [number, number]> = {
  Munich: [48.1351, 11.582],
  Berlin: [52.52, 13.405],
  Frankfurt: [50.1109, 8.6821],
  Hamburg: [53.5511, 9.9937],
  Kochi: [9.9312, 76.2673],
  Delhi: [28.6139, 77.209],
};

export function OverviewView({
  vehicles,
  tours,
  drivers,
  onSelectVehicle,
  onOpenAddTourModal,
}: OverviewViewProps) {
  const activeVehicles = vehicles.filter((v) => v.status === 'Active' || v.status === 'On Tour');
  const inServiceCount = vehicles.filter((v) => v.status === 'In service').length;
  const totalFleet = vehicles.length;
  const activePercentage = totalFleet > 0 ? Math.round((activeVehicles.length / totalFleet) * 100) : 0;

  const [selectedTourId, setSelectedTourId] = useState<string | null>(() => {
    const firstActive = tours.find((t) => t.status === 'In Progress') || tours[0];
    return firstActive ? firstActive.id : null;
  });

  useEffect(() => {
    if (!selectedTourId && tours.length > 0) {
      const firstActive = tours.find((t) => t.status === 'In Progress') || tours[0];
      if (firstActive) setSelectedTourId(firstActive.id);
    }
  }, [tours, selectedTourId]);

  const selectedTour = useMemo(
    () => tours.find((t) => t.id === selectedTourId) || null,
    [tours, selectedTourId]
  );

  const [selectedRoute, setSelectedRoute] = useState<{
    pickup: [number, number] | null;
    dropoff: [number, number] | null;
    polyline: [number, number][];
    distanceKm?: number;
    durationMin?: number;
  }>({ pickup: null, dropoff: null, polyline: [] });

  useEffect(() => {
    if (!selectedTour) {
      setSelectedRoute({ pickup: null, dropoff: null, polyline: [] });
      return;
    }

    let cancelled = false;

    const geocode = async (query: string): Promise<[number, number] | null> => {
      const q = query.trim();
      if (!q) return null;
      try {
        const res = await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=1`);
        if (res.ok) {
          const data = (await res.json()) as {
            features?: Array<{ geometry?: { coordinates?: [number, number] } }>;
          };
          const coords = data.features?.[0]?.geometry?.coordinates;
          if (coords && coords.length >= 2) return [coords[1], coords[0]];
        }
      } catch {
        // fallback below
      }
      try {
        const nomRes = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(q)}&limit=1`
        );
        if (nomRes.ok) {
          const nomData = (await nomRes.json()) as Array<{ lat: string; lon: string }>;
          if (nomData[0]) return [Number(nomData[0].lat), Number(nomData[0].lon)];
        }
      } catch {
        // ignore
      }
      return null;
    };

    const loadRoute = async () => {
      const pickup: [number, number] | null =
        selectedTour.pickupLat != null && selectedTour.pickupLng != null
          ? [selectedTour.pickupLat, selectedTour.pickupLng]
          : await geocode(selectedTour.pickupLocation);

      const dropoff: [number, number] | null =
        selectedTour.dropoffLat != null && selectedTour.dropoffLng != null
          ? [selectedTour.dropoffLat, selectedTour.dropoffLng]
          : await geocode(selectedTour.dropoffLocation);

      if (cancelled) return;

      if (!pickup && !dropoff) {
        setSelectedRoute({ pickup: null, dropoff: null, polyline: [] });
        return;
      }

      if (pickup && dropoff) {
        try {
          const url = `https://router.project-osrm.org/route/v1/driving/${pickup[1]},${pickup[0]};${dropoff[1]},${dropoff[0]}?overview=full&geometries=geojson`;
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
              const pts = (route.geometry?.coordinates || []).map(
                ([lng, lat]) => [lat, lng] as [number, number]
              );
              setSelectedRoute({
                pickup,
                dropoff,
                polyline: pts.length > 1 ? pts : [pickup, dropoff],
                distanceKm: route.distance / 1000,
                durationMin: Math.round(route.duration / 60),
              });
              return;
            }
          }
        } catch {
          // fallback to straight line
        }
        if (!cancelled) {
          setSelectedRoute({ pickup, dropoff, polyline: [pickup, dropoff] });
        }
        return;
      }

      setSelectedRoute({ pickup, dropoff, polyline: [] });
    };

    loadRoute();
    return () => {
      cancelled = true;
    };
  }, [selectedTour]);

  const mapMarkers = useMemo(() => {
    const vehicleMarkers = vehicles.map((v, idx) => {
      const locKey = Object.keys(CITY_COORDS).find((c) =>
        v.currentLocation?.toLowerCase().includes(c.toLowerCase())
      );
      const base = locKey ? CITY_COORDS[locKey] : [48.1351, 11.582];
      const offsetLat = ((idx % 5) - 2) * 0.015;
      const offsetLng = (((idx * 3) % 5) - 2) * 0.02;
      return {
        id: v.id,
        lat: base[0] + offsetLat,
        lng: base[1] + offsetLng,
        label: `${v.plate} • ${v.make} ${v.model}`,
        sublabel: `${v.status} • ${v.assignedDriverName || 'Unassigned'}`,
        status: v.status,
      };
    });

    if (selectedTour && selectedRoute.pickup) {
      vehicleMarkers.push({
        id: `pickup-${selectedTour.id}`,
        lat: selectedRoute.pickup[0],
        lng: selectedRoute.pickup[1],
        label: `Pickup: ${selectedTour.pickupLocation}`,
        sublabel: `${selectedTour.tripCode} • ${selectedTour.startTime}`,
        status: 'Active',
      });
    }
    if (selectedTour && selectedRoute.dropoff) {
      vehicleMarkers.push({
        id: `dropoff-${selectedTour.id}`,
        lat: selectedRoute.dropoff[0],
        lng: selectedRoute.dropoff[1],
        label: `Dropoff: ${selectedTour.dropoffLocation}`,
        sublabel: `${selectedTour.tripCode} • ${selectedTour.endTime}`,
        status: 'Unavailable',
      });
    }

    return vehicleMarkers;
  }, [vehicles, selectedTour, selectedRoute]);

  return (
    <div className="flex flex-col gap-6">
      {/* 4 Metric Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Total Fleet"
          value={totalFleet}
          subtitle={`${inServiceCount} currently in maintenance bay`}
          icon={<Truck01 className="h-5 w-5" />}
          trend={{ label: `${activePercentage}% Ready`, color: 'success' }}
          accentColor="emerald"
        />
        <MetricCard
          title="Active Tours"
          value={tours.filter((t) => t.status === 'In Progress').length}
          subtitle={`${tours.length} total scheduled dispatches`}
          icon={<Compass01 className="h-5 w-5" />}
          trend={{ label: 'Live GPS', color: 'blue' }}
          accentColor="blue"
        />
        <MetricCard
          title="Chauffeurs Online"
          value={drivers.filter((d) => d.status === 'Available' || d.status === 'On Tour').length}
          subtitle={`${drivers.length} total agency drivers`}
          icon={<Users01 className="h-5 w-5" />}
          trend={{ label: 'Verified', color: 'brand' }}
          accentColor="purple"
        />
        <MetricCard
          title="Fleet Health Avg"
          value={`${
            totalFleet > 0
              ? Math.round(vehicles.reduce((acc, v) => acc + v.healthScore, 0) / totalFleet)
              : 100
          }%`}
          subtitle="Diagnostics & inspection score"
          icon={<TrendUp01 className="h-5 w-5" />}
          trend={{ label: '+2.4%', color: 'success' }}
          accentColor="amber"
        />
      </div>

      {/* Live Map & Active Tours Split */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Live Fleet Telemetry Map
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {selectedTour
                  ? `${selectedTour.tripCode}: ${selectedTour.pickupLocation} → ${selectedTour.dropoffLocation}${
                      selectedRoute.distanceKm != null
                        ? ` (${selectedRoute.distanceKm.toFixed(1)} km • ~${selectedRoute.durationMin} min)`
                        : ''
                    }`
                  : 'Real-time OpenStreetMap positioning across active routes'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                color="primary"
                size="sm"
                iconLeading={<Plus className="h-3.5 w-3.5" />}
                onPress={onOpenAddTourModal}
              >
                Dispatch Trip
              </Button>
            </div>
          </div>

          <OpenStreetMap
            markers={mapMarkers}
            polyline={selectedRoute.polyline}
            height="360px"
            onMarkerClick={(id) => {
              const found = vehicles.find((v) => v.id === id);
              if (found) onSelectVehicle(found);
            }}
          />
        </div>

        {/* Active Dispatches Panel */}
        <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Active Dispatches</h3>
            <Badge color="blue" size="sm">
              {tours.length} tours
            </Badge>
          </div>
          <div className="flex flex-1 flex-col gap-3 overflow-y-auto max-h-[360px]">
            {tours.slice(0, 6).map((tour) => {
              const isSelected = tour.id === selectedTourId;
              return (
                <button
                  key={tour.id}
                  type="button"
                  onClick={() => setSelectedTourId(tour.id)}
                  className={`flex flex-col gap-1.5 rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-emerald-500 bg-emerald-50/50 dark:border-emerald-600 dark:bg-emerald-950/30'
                      : 'border-slate-200 bg-slate-50/50 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-800/30'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">
                      {tour.tripCode}
                    </span>
                    <Badge
                      color={
                        tour.status === 'In Progress'
                          ? 'blue'
                          : tour.status === 'Completed'
                            ? 'success'
                            : 'warning'
                      }
                      size="sm"
                    >
                      {tour.status}
                    </Badge>
                  </div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    {tour.title}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {tour.pickupLocation} → {tour.dropoffLocation}
                  </div>
                  <div className="mt-1 flex items-center justify-between text-[11px] font-medium text-slate-600 dark:text-slate-300">
                    <span>{tour.vehiclePlate}</span>
                    <span>{tour.driverName}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
