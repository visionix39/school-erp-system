import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET() {
  return json(store.subjects);
}

export async function POST(request) {
  const body = await request.json();
  const id = `SUB${String(store.counters.subject).padStart(2, '0')}`;
  store.counters.subject += 1;

  const subject = {
    id,
    name: body.name,
    code: body.code || body.name?.slice(0, 3).toUpperCase(),
  };
  store.subjects.push(subject);
  return json(subject, 201);
}
