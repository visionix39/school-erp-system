import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET() {
  return json(store.holidays);
}

export async function POST(request) {
  const body = await request.json();
  if (!body.name || !body.date) {
    return json({ error: 'name and date are required' }, 400);
  }
  const id = `HOL${String(store.counters.holiday).padStart(3, '0')}`;
  store.counters.holiday += 1;
  const holiday = {
    id,
    name: body.name,
    date: body.date,
    endDate: body.endDate || null,
    type: body.type || 'national',
    sessionId: body.sessionId || store.academicSessions.find((s) => s.isCurrent)?.id,
  };
  store.holidays.push(holiday);
  return json(holiday, 201);
}
