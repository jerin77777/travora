#!/usr/bin/env node
/**
 * Cross-platform Python runner for Travora Voyages Seeder
 * Resolves 'py', 'python', or 'python3' and forwards all CLI arguments.
 */

const { spawnSync } = require('child_process');
const path = require('path');

const seedScript = path.resolve(__dirname, '..', 'seed.py');
const extraArgs = process.argv.slice(2);

// Check available Python binaries in order of priority on Windows and Unix
const candidates = process.platform === 'win32'
  ? ['py', 'python', 'python3']
  : ['python3', 'python', 'py'];

let executed = false;

for (const bin of candidates) {
  try {
    // Quick probe to check if the binary is callable
    const probe = spawnSync(bin, ['--version'], { stdio: 'ignore' });
    if (probe.status === 0) {
      const result = spawnSync(bin, [seedScript, ...extraArgs], { stdio: 'inherit' });
      executed = true;
      process.exit(result.status ?? 0);
    }
  } catch (err) {
    // Try next candidate
  }
}

if (!executed) {
  console.error('\x1b[31m[ERROR]\x1b[0m Python runtime not detected on your system.');
  console.error('Please ensure Python is installed and accessible via "py", "python", or "python3".');
  console.error('Download Python from: https://www.python.org/downloads/');
  process.exit(1);
}
