import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET(_request, { params }) {
  const app = store.applications.find((a) => a.id === params.id);
  if (!app) return json({ error: 'Application not found' }, 404);
  return json(store.enrichApplication(app));
}
