const { execSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const rootDir = path.resolve(__dirname, '..');
const mobileDir = path.join(rootDir, 'mobile');
const apkSource = path.join(
  mobileDir,
  'build',
  'app',
  'outputs',
  'flutter-apk',
  'app-release.apk'
);
const targetDir = path.join(rootDir, 'dashboard', 'public', 'downloads');
const targetApk = path.join(targetDir, 'travora-driver-app.apk');

console.log('[setup:app] Building Travora Driver App (Android release APK)...');
execSync('flutter build apk --release', {
  cwd: mobileDir,
  stdio: 'inherit',
});

if (!fs.existsSync(apkSource)) {
  console.error(`[setup:app] Error: Built APK not found at ${apkSource}`);
  process.exit(1);
}

fs.mkdirSync(targetDir, { recursive: true });
fs.copyFileSync(apkSource, targetApk);

const sizeMb = (fs.statSync(targetApk).size / (1024 * 1024)).toFixed(2);
console.log(`[setup:app] Copied APK (${sizeMb} MB) -> ${targetApk}`);
