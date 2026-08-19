import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET() {
  return json(store.academicSessions);
}

export async function POST(request) {
  const body = await request.json();
  const session = {
    id: body.id || `AS${body.name?.replace('-', '')}`,
    name: body.name,
    startDate: body.startDate,
    endDate: body.endDate,
    isCurrent: !!body.isCurrent,
  };

  if (session.isCurrent) {
    store.academicSessions.forEach((s) => {
      s.isCurrent = false;
    });
  }

  store.academicSessions.push(session);
  return json(session, 201);
}

export async function PATCH(request) {
  const body = await request.json();
  const session = store.academicSessions.find((s) => s.id === body.id);
  if (!session) return json({ error: 'Session not found' }, 404);

  if (body.isCurrent) {
    store.academicSessions.forEach((s) => {
      s.isCurrent = s.id === session.id;
    });
  }

  if (body.name) session.name = body.name;
  if (body.startDate) session.startDate = body.startDate;
  if (body.endDate) session.endDate = body.endDate;

  return json(session);
}
