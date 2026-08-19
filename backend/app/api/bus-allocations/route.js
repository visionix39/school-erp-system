import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET() {
  return json(
    store.studentBusAllocations.map((a) => {
      const student = store.students.find((s) => s.id === a.studentId);
      const bus = store.buses.find((b) => b.id === a.busId);
      const route = store.transportRoutes.find((r) => r.id === a.routeId);
      const stop = store.transportStops.find((s) => s.id === a.stopId);
      return {
        ...a,
        studentName: student ? `${student.firstName} ${student.lastName}` : null,
        studentCode: student?.studentId || null,
        busNumber: bus?.number || null,
        routeName: route?.name || null,
        stopName: stop?.name || null,
      };
    })
  );
}

export async function POST(request) {
  const body = await request.json();
  if (!body.studentId || !body.busId || !body.routeId || !body.stopId) {
    return json({ error: 'studentId, busId, routeId, and stopId are required' }, 400);
  }
  const existing = store.studentBusAllocations.find(
    (a) => a.studentId === body.studentId && a.status === 'active'
  );
  if (existing) existing.status = 'inactive';

  const id = `SBA${String(store.counters.busAllocation).padStart(3, '0')}`;
  store.counters.busAllocation += 1;
  const allocation = {
    id,
    studentId: body.studentId,
    busId: body.busId,
    routeId: body.routeId,
    stopId: body.stopId,
    status: 'active',
  };
  store.studentBusAllocations.push(allocation);
  const student = store.students.find((s) => s.id === allocation.studentId);
  return json(
    {
      ...allocation,
      studentName: student ? `${student.firstName} ${student.lastName}` : null,
    },
    201
  );
}
