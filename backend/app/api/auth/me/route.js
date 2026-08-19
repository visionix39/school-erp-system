import store from '@/lib/store';
import { json, corsOptions, getBearerToken } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET(request) {
  const token = getBearerToken(request);
  const user = store.getUserByToken(token);
  if (!user) {
    return json({ error: 'Not authenticated.' }, 401);
  }
  return json({ user: store.publicUser(user) });
}
