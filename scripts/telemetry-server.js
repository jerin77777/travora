#!/usr/bin/env node
/**
 * Standalone High-Speed GPS Telemetry Server for Travora Fleet
 * Routes GPS writes directly to MongoDB to protect against Firebase Firestore billing spikes.
 */

const http = require('http');
const path = require('path');
const fs = require('fs');

// Load environment variables from .env
const envPath = path.resolve(__dirname, '..', '.env');
if (fs.existsSync(envPath)) {
  const content = fs.readFileSync(envPath, 'utf8');
  content.split('\n').forEach(line => {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith('#')) {
      const idx = trimmed.indexOf('=');
      if (idx > 0) {
        const key = trimmed.substring(0, idx).trim();
        const val = trimmed.substring(idx + 1).trim().replace(/^['"]|['"]$/g, '');
        if (!process.env[key]) {
          process.env[key] = val;
        }
      }
    }
  });
}

const PORT = process.env.TELEMETRY_PORT || 5055;

async function startServer() {
  const handlerModule = await import('../dashboard/server/telemetryHandler.js');
  const { handleTelemetryRequest } = handlerModule;

  const server = http.createServer(async (req, res) => {
    try {
      const handled = await handleTelemetryRequest(req, res, {
        mongoUri: process.env.MONGODB_URI,
        dbName: process.env.MONGODB_DB_NAME || 'travora_fleet',
        collection: process.env.MONGODB_COLLECTION || 'gps_telemetry'
      });
      if (!handled) {
        res.statusCode = 404;
        res.end(JSON.stringify({ error: 'Endpoint not found' }));
      }
    } catch (err) {
      res.statusCode = 500;
      res.end(JSON.stringify({ error: 'Internal telemetry error', detail: err.message }));
    }
  });

  server.listen(PORT, () => {
    console.log(`\n======================================================`);
    console.log(`🚀 Travora MongoDB Telemetry Server active on port ${PORT}`);
    console.log(`📍 Endpoint: http://localhost:${PORT}/api/telemetry/status`);
    console.log(`🛡️ Firebase Protection: Enabled (0 Firestore writes for GPS)`);
    console.log(`======================================================\n`);
  });
}

startServer().catch(err => {
  console.error('Failed to start telemetry server:', err);
  process.exit(1);
});

