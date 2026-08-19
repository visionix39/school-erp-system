import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET() {
  return json(store.designations);
}

export async function POST(request) {
  const body = await request.json();
  if (!body.title) return json({ error: 'title is required' }, 400);
  const id = `DES${String(store.counters.designation).padStart(2, '0')}`;
  store.counters.designation += 1;
  const designation = {
    id,
    title: body.title,
    level: Number(body.level) || 1,
  };
  store.designations.push(designation);
  return json(designation, 201);
}
