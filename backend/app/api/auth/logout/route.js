import store from '@/lib/store';
import { json, corsOptions, getBearerToken } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function POST(request) {
  const token = getBearerToken(request);
  if (token && store.sessions[token]) {
    delete store.sessions[token];
  }
  return json({ ok: true });
}
