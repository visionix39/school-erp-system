import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export async function POST(request, { params }) {
  const app = store.applications.find((a) => a.id === params.id);
  if (!app) return json({ error: 'Application not found' }, 404);
  if (app.status !== 'pending') {
    return json({ error: `Cannot reject application with status: ${app.status}` }, 400);
  }

  const body = await request.json().catch(() => ({}));
  app.status = 'rejected';
  app.reviewedAt = new Date().toISOString();
  app.rejectionReason = body.reason || 'Application rejected by admission office';
  return json(store.enrichApplication(app));
}
