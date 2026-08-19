import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET(request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type');
  const buildingId = searchParams.get('buildingId');
  let list = store.rooms.map(store.enrichRoom);
  if (type) list = list.filter((r) => r.type === type);
  if (buildingId) list = list.filter((r) => r.buildingId === buildingId);
  return json(list);
}

export async function POST(request) {
  const body = await request.json();
  if (!body.name || !body.buildingId) {
    return json({ error: 'name and buildingId are required' }, 400);
  }
  const id = `RM${String(store.counters.room).padStart(3, '0')}`;
  store.counters.room += 1;
  const room = {
    id,
    buildingId: body.buildingId,
    name: body.name,
    type: body.type || 'classroom',
    capacity: Number(body.capacity) || 30,
    floor: Number(body.floor) || 1,
    classId: body.classId || null,
    sectionId: body.sectionId || null,
  };
  store.rooms.push(room);
  return json(store.enrichRoom(room), 201);
}
