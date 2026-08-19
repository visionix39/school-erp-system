import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const backendDir = join(dirname(fileURLToPath(import.meta.url)), '..');
const spaDist = join(backendDir, '..', 'frontend', 'dist');
const publicDir = join(backendDir, 'public');

if (!existsSync(spaDist)) {
  throw new Error('Frontend build not found at frontend/dist. Run the Vite build first.');
}

rmSync(publicDir, { recursive: true, force: true });
mkdirSync(publicDir, { recursive: true });
cpSync(spaDist, publicDir, { recursive: true });
console.log('Copied frontend dist to backend/public');
