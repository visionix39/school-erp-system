import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET(request) {
  const { searchParams } = new URL(request.url);
  const role = searchParams.get('role');
  let list = store.transportDrivers;
  if (role) list = list.filter((d) => d.role === role);
  return json(list);
}

export async function POST(request) {
  const body = await request.json();
  if (!body.name || !body.role) {
    return json({ error: 'name and role are required' }, 400);
  }
  const prefix = body.role === 'conductor' ? 'CON' : 'DRV';
  const id = `${prefix}${String(store.counters.driver).padStart(3, '0')}`;
  store.counters.driver += 1;
  const person = {
    id,
    name: body.name,
    phone: body.phone || '',
    licenseNumber: body.licenseNumber || null,
    role: body.role,
    status: body.status || 'active',
    joinDate: body.joinDate || new Date().toISOString().slice(0, 10),
  };
  store.transportDrivers.push(person);
  return json(person, 201);
}
