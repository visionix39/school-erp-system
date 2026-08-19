import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export async function POST(request, { params }) {
  const cls = store.classes.find((c) => c.id === params.id);
  if (!cls) return json({ error: 'Class not found' }, 404);

  const body = await request.json();
  const secId = `SEC${String(store.counters.section).padStart(3, '0')}`;
  store.counters.section += 1;

  const section = {
    id: secId,
    name: body.name || String.fromCharCode(65 + cls.sections.length),
    capacity: body.capacity || 30,
    classId: cls.id,
  };

  cls.sections.push(section);
  cls.capacity = cls.sections.reduce((sum, s) => sum + s.capacity, 0);

  return json(store.enrichClass(cls), 201);
}
