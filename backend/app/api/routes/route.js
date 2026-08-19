import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET() {
  return json(store.transportRoutes.map(store.enrichRoute));
}

export async function POST(request) {
  const body = await request.json();
  if (!body.name) return json({ error: 'name is required' }, 400);
  const id = `RT${String(store.counters.route).padStart(3, '0')}`;
  store.counters.route += 1;
  const route = {
    id,
    name: body.name,
    description: body.description || '',
    departureTime: body.departureTime || '07:00',
    arrivalTime: body.arrivalTime || '08:00',
    status: body.status || 'active',
  };
  store.transportRoutes.push(route);
  return json(store.enrichRoute(route), 201);
}
