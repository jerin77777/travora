import { MongoClient, type Collection } from 'mongodb';

interface TelemetryRecord {
  tripId: string;
  vehiclePlate: string;
  driverName?: string;
  latitude: number;
  longitude: number;
  speed: number;
  heading: number;
  altitude?: number;
  batteryLevel?: number;
  status: 'moving' | 'idle' | 'stopped';
  source?: string;
  timestamp: number;
}

let clientPromise: Promise<MongoClient> | null = null;
const memoryRecords: TelemetryRecord[] = [];

function getMongoUri() {
  return process.env.MONGODB_URI || '';
}

async function getCollection(): Promise<Collection<TelemetryRecord> | null> {
  const uri = getMongoUri();
  if (!uri) return null;
  if (!clientPromise) clientPromise = new MongoClient(uri).connect();
  const client = await clientPromise;
  return client.db(process.env.MONGODB_DB_NAME || 'travora_fleet')
    .collection<TelemetryRecord>(process.env.MONGODB_COLLECTION || 'gps_telemetry');
}

export function getTelemetryStatusSnapshot() {
  const mongoConfigured = Boolean(getMongoUri());
  return {
    status: mongoConfigured ? 'ok' : 'degraded',
    mongoConfigured,
    mongoConnected: mongoConfigured,
    activeDatabase: mongoConfigured ? (process.env.MONGODB_DB_NAME || 'travora_fleet') : null,
    message: mongoConfigured ? 'MongoDB telemetry configuration detected' : 'MongoDB telemetry is not configured',
    cachedTripsCount: new Set(memoryRecords.map((record) => record.tripId)).size,
  };
}

export async function recordGpsPing(ping: TelemetryRecord) {
  const record = { ...ping, timestamp: ping.timestamp || Date.now(), source: ping.source || 'api' };
  const collection = await getCollection();
  if (collection) {
    await collection.insertOne(record);
    return { source: 'mongodb' };
  }
  memoryRecords.push(record);
  if (memoryRecords.length > 500) memoryRecords.shift();
  return { source: 'memory' };
}

export async function getLatestGps(tripId?: string, vehiclePlate?: string) {
  const collection = await getCollection();
  if (collection) {
    const filter: Record<string, string> = {};
    if (tripId) filter.tripId = tripId;
    if (vehiclePlate) filter.vehiclePlate = vehiclePlate;
    return await collection.find(filter).sort({ timestamp: -1 }).limit(1).next();
  }
  return [...memoryRecords].reverse().find((record) =>
    (!tripId || record.tripId === tripId) && (!vehiclePlate || record.vehiclePlate === vehiclePlate)
  ) || null;
}

export async function getGpsHistory(tripId: string, limit = 50) {
  const collection = await getCollection();
  if (collection) {
    return await collection.find({ tripId }).sort({ timestamp: -1 }).limit(Math.min(limit, 500)).toArray();
  }
  return memoryRecords.filter((record) => record.tripId === tripId).slice(-Math.min(limit, 500)).reverse();
}
