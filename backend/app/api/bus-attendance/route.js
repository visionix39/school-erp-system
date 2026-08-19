import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET(request) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get('date');
  const busId = searchParams.get('busId');
  let list = store.busAttendance.map((a) => {
    const student = store.students.find((s) => s.id === a.studentId);
    const bus = store.buses.find((b) => b.id === a.busId);
    const stop = store.transportStops.find((s) => s.id === a.stopId);
    return {
      ...a,
      studentName: student ? `${student.firstName} ${student.lastName}` : null,
      busNumber: bus?.number || null,
      stopName: stop?.name || null,
    };
  });
  if (date) list = list.filter((a) => a.date === date);
  if (busId) list = list.filter((a) => a.busId === busId);
  return json(list);
}

export async function POST(request) {
  const body = await request.json();
  if (!body.busId || !body.studentId || !body.date || !body.trip) {
    return json({ error: 'busId, studentId, date, and trip are required' }, 400);
  }
  const id = `BA${String(store.counters.busAttendance).padStart(3, '0')}`;
  store.counters.busAttendance += 1;
  const record = {
    id,
    busId: body.busId,
    studentId: body.studentId,
    date: body.date,
    trip: body.trip,
    status: body.status || 'boarded',
    time: body.time || new Date().toISOString().slice(11, 16),
    stopId: body.stopId || null,
  };
  store.busAttendance.push(record);
  const student = store.students.find((s) => s.id === record.studentId);
  return json(
    {
      ...record,
      studentName: student ? `${student.firstName} ${student.lastName}` : null,
    },
    201
  );
}
