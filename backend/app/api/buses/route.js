import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET() {
  return json(store.buses.map(store.enrichBus));
}

export async function POST(request) {
  const body = await request.json();
  if (!body.number || !body.plateNumber) {
    return json({ error: 'number and plateNumber are required' }, 400);
  }
  const id = `BUS${String(store.counters.bus).padStart(3, '0')}`;
  store.counters.bus += 1;
  const bus = {
    id,
    number: body.number,
    plateNumber: body.plateNumber,
    capacity: Number(body.capacity) || 40,
    driverId: body.driverId || null,
    conductorId: body.conductorId || null,
    routeId: body.routeId || null,
    status: body.status || 'active',
    gpsLat: body.gpsLat ?? null,
    gpsLng: body.gpsLng ?? null,
    lastGpsAt: null,
  };
  store.buses.push(bus);
  return json(store.enrichBus(bus), 201);
}
