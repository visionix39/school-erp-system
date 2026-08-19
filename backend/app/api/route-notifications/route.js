import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET() {
  return json(
    store.routeNotifications.map((n) => ({
      ...n,
      routeName: store.transportRoutes.find((r) => r.id === n.routeId)?.name || null,
      busNumber: store.buses.find((b) => b.id === n.busId)?.number || null,
    }))
  );
}

export async function POST(request) {
  const body = await request.json();
  if (!body.routeId || !body.message) {
    return json({ error: 'routeId and message are required' }, 400);
  }
  const id = `RN${String(store.counters.routeNotification).padStart(3, '0')}`;
  store.counters.routeNotification += 1;
  const note = {
    id,
    routeId: body.routeId,
    busId: body.busId || null,
    type: body.type || 'info',
    message: body.message,
    sentAt: new Date().toISOString(),
    channel: body.channel || 'sms',
  };
  store.routeNotifications.push(note);
  return json(
    {
      ...note,
      routeName: store.transportRoutes.find((r) => r.id === note.routeId)?.name || null,
    },
    201
  );
}
