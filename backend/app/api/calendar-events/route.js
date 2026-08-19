import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET() {
  return json(
    store.calendarEvents.map((e) => ({
      ...e,
      sessionName: store.academicSessions.find((s) => s.id === e.sessionId)?.name || null,
    }))
  );
}

export async function POST(request) {
  const body = await request.json();
  if (!body.title || !body.startDate) {
    return json({ error: 'title and startDate are required' }, 400);
  }
  const id = `EV${String(store.counters.calendarEvent).padStart(3, '0')}`;
  store.counters.calendarEvent += 1;
  const event = {
    id,
    title: body.title,
    type: body.type || 'event',
    startDate: body.startDate,
    endDate: body.endDate || body.startDate,
    description: body.description || '',
    sessionId: body.sessionId || store.academicSessions.find((s) => s.isCurrent)?.id,
  };
  store.calendarEvents.push(event);
  return json(event, 201);
}
