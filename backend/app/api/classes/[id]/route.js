import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET(_request, { params }) {
  const cls = store.classes.find((c) => c.id === params.id);
  if (!cls) return json({ error: 'Class not found' }, 404);
  return json(store.enrichClass(cls));
}

export async function PUT(request, { params }) {
  const cls = store.classes.find((c) => c.id === params.id);
  if (!cls) return json({ error: 'Class not found' }, 404);

  const body = await request.json();
  if (body.name !== undefined) cls.name = body.name;
  if (body.level !== undefined) cls.level = body.level;
  if (body.capacity !== undefined) cls.capacity = body.capacity;
  if (body.subjectTeachers !== undefined) cls.subjectTeachers = body.subjectTeachers;

  return json(store.enrichClass(cls));
}
