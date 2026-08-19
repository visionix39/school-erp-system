import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET() {
  return json(
    store.campuses.map((c) => ({
      ...c,
      buildingCount: store.buildings.filter((b) => b.campusId === c.id).length,
    }))
  );
}

export async function POST(request) {
  const body = await request.json();
  if (!body.name) return json({ error: 'name is required' }, 400);
  const id = `CAM${String(store.counters.campus).padStart(2, '0')}`;
  store.counters.campus += 1;
  const campus = {
    id,
    name: body.name,
    code: body.code || body.name.slice(0, 4).toUpperCase(),
    address: body.address || '',
    phone: body.phone || '',
    email: body.email || '',
    principal: body.principal || '',
    status: body.status || 'active',
  };
  store.campuses.push(campus);
  return json({ ...campus, buildingCount: 0 }, 201);
}
