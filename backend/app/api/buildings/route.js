import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET(request) {
  const { searchParams } = new URL(request.url);
  const campusId = searchParams.get('campusId');
  let list = store.buildings.map((b) => ({
    ...b,
    campusName: store.campuses.find((c) => c.id === b.campusId)?.name || null,
    roomCount: store.rooms.filter((r) => r.buildingId === b.id).length,
  }));
  if (campusId) list = list.filter((b) => b.campusId === campusId);
  return json(list);
}

export async function POST(request) {
  const body = await request.json();
  if (!body.name || !body.campusId) {
    return json({ error: 'name and campusId are required' }, 400);
  }
  const id = `BLD${String(store.counters.building).padStart(2, '0')}`;
  store.counters.building += 1;
  const building = {
    id,
    campusId: body.campusId,
    name: body.name,
    floors: Number(body.floors) || 1,
    yearBuilt: Number(body.yearBuilt) || null,
  };
  store.buildings.push(building);
  return json(
    {
      ...building,
      campusName: store.campuses.find((c) => c.id === building.campusId)?.name || null,
      roomCount: 0,
    },
    201
  );
}
