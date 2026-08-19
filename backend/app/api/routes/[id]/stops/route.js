import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET(_request, { params }) {
  const route = store.transportRoutes.find((r) => r.id === params.id);
  if (!route) return json({ error: 'Route not found' }, 404);
  return json(
    store.transportStops
      .filter((s) => s.routeId === params.id)
      .sort((a, b) => a.sequence - b.sequence)
  );
}

export async function POST(request, { params }) {
  const route = store.transportRoutes.find((r) => r.id === params.id);
  if (!route) return json({ error: 'Route not found' }, 404);
  const body = await request.json();
  if (!body.name) return json({ error: 'name is required' }, 400);
  const existing = store.transportStops.filter((s) => s.routeId === params.id);
  const id = `STP${String(store.counters.stop).padStart(3, '0')}`;
  store.counters.stop += 1;
  const stop = {
    id,
    routeId: params.id,
    name: body.name,
    sequence: Number(body.sequence) || existing.length + 1,
    pickupTime: body.pickupTime || '',
    dropTime: body.dropTime || '',
    lat: body.lat ?? null,
    lng: body.lng ?? null,
  };
  store.transportStops.push(stop);
  return json(stop, 201);
}
