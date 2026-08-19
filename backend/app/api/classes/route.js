import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET() {
  return json(store.classes.map(store.enrichClass));
}

export async function POST(request) {
  const body = await request.json();
  const id = `CLS${String(store.counters.class).padStart(2, '0')}`;
  store.counters.class += 1;

  const newClass = {
    id,
    name: body.name,
    level: body.level || store.classes.length + 1,
    capacity: body.capacity || 60,
    sections: (body.sections || [{ name: 'A', capacity: 30 }]).map((sec) => {
      const secId = `SEC${String(store.counters.section).padStart(3, '0')}`;
      store.counters.section += 1;
      return {
        id: secId,
        name: sec.name,
        capacity: sec.capacity || 30,
        classId: id,
      };
    }),
    subjectTeachers: body.subjectTeachers || [],
  };

  store.classes.push(newClass);
  return json(store.enrichClass(newClass), 201);
}
