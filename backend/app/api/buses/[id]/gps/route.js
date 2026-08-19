import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export async function POST(request, { params }) {
  const bus = store.buses.find((b) => b.id === params.id);
  if (!bus) return json({ error: 'Bus not found' }, 404);
  const body = await request.json();
  if (body.gpsLat === undefined || body.gpsLng === undefined) {
    return json({ error: 'gpsLat and gpsLng are required' }, 400);
  }
  bus.gpsLat = Number(body.gpsLat);
  bus.gpsLng = Number(body.gpsLng);
  bus.lastGpsAt = new Date().toISOString();
  return json(store.enrichBus(bus));
}
