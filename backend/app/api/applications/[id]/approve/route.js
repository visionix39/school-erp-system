import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function POST(_request, { params }) {
  const app = store.applications.find((a) => a.id === params.id);
  if (!app) return json({ error: 'Application not found' }, 404);
  if (app.status !== 'pending') {
    return json({ error: `Cannot approve application with status: ${app.status}` }, 400);
  }

  app.status = 'approved';
  app.reviewedAt = new Date().toISOString();
  app.rejectionReason = null;
  return json(store.enrichApplication(app));
}
