/**
 * Travora Live GPS Telemetry Service
 * Interfaces with MongoDB-backed telemetry endpoints to avoid Firebase Firestore write charges.
 */

export interface GpsPing {
  id?: string;
  tripId: string;
  vehiclePlate: string;
  driverName?: string;
  latitude: number;
  longitude: number;
  speed: number; // km/h
  heading: number; // degrees 0-360
  altitude?: number;
  batteryLevel?: number;
  status: 'moving' | 'idle' | 'stopped';
  source?: string;
  timestamp: number;
}

export interface TelemetryStatus {
  status: string;
  mongoConfigured: boolean;
  mongoConnected: boolean;
  activeDatabase: string | null;
  message: string;
  cachedTripsCount: number;
}

const API_BASE = process.env.NEXT_PUBLIC_TELEMETRY_API_URL || '/api/telemetry';

export async function fetchTelemetryStatus(): Promise<TelemetryStatus | null> {
  try {
    const res = await fetch(`${API_BASE}/status`);
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function postGpsPing(ping: GpsPing): Promise<{ success: boolean; savedTo: string } | null> {
  try {
    const res = await fetch(`${API_BASE}/ping`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(ping)
    });
    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    console.warn('Failed to post GPS telemetry ping:', err);
    return null;
  }
}

export async function fetchLatestGps(tripId?: string, vehiclePlate?: string): Promise<GpsPing | null> {
  try {
    const params = new URLSearchParams();
    if (tripId) params.append('tripId', tripId);
    if (vehiclePlate) params.append('vehiclePlate', vehiclePlate);

    const res = await fetch(`${API_BASE}/latest?${params.toString()}`);
    if (!res.ok) return null;
    const data = await res.json();
    return data.telemetry || null;
  } catch (err) {
    console.warn('Failed to fetch latest GPS telemetry:', err);
    return null;
  }
}

export async function fetchGpsHistory(tripId: string, limit = 40): Promise<GpsPing[]> {
  try {
    const res = await fetch(`${API_BASE}/history?tripId=${encodeURIComponent(tripId)}&limit=${limit}`);
    if (!res.ok) return [];
    const data = await res.json();
    return data.history || [];
  } catch {
    return [];
  }
}

/**
 * Calculates bearing (heading angle in degrees 0-360) between two coordinates
 */
export function calculateBearing(startLat: number, startLng: number, destLat: number, destLng: number): number {
  const startLatRad = (startLat * Math.PI) / 180;
  const startLngRad = (startLng * Math.PI) / 180;
  const destLatRad = (destLat * Math.PI) / 180;
  const destLngRad = (destLng * Math.PI) / 180;

  const y = Math.sin(destLngRad - startLngRad) * Math.cos(destLatRad);
  const x =
    Math.cos(startLatRad) * Math.sin(destLatRad) -
    Math.sin(startLatRad) * Math.cos(destLatRad) * Math.cos(destLngRad - startLngRad);

  let brng = (Math.atan2(y, x) * 180) / Math.PI;
  return (brng + 360) % 360;
}

