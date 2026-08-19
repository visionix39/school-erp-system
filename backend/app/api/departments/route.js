import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET() {
  return json(
    store.departments.map((d) => ({
      ...d,
      headName: store.teachers.find((t) => t.id === d.headId)?.name || null,
      staffCount: store.teachers.filter((t) => t.departmentId === d.id).length,
    }))
  );
}

export async function POST(request) {
  const body = await request.json();
  if (!body.name) return json({ error: 'name is required' }, 400);
  const id = `DEP${String(store.counters.department).padStart(2, '0')}`;
  store.counters.department += 1;
  const dept = {
    id,
    name: body.name,
    code: body.code || body.name.slice(0, 4).toUpperCase(),
    headId: body.headId || null,
  };
  store.departments.push(dept);
  return json(dept, 201);
}
