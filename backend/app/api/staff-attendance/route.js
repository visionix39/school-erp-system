import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET(request) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get('date');
  const staffId = searchParams.get('staffId');
  let list = store.staffAttendance.map((a) => ({
    ...a,
    staffName: store.teachers.find((t) => t.id === a.staffId)?.name || null,
  }));
  if (date) list = list.filter((a) => a.date === date);
  if (staffId) list = list.filter((a) => a.staffId === staffId);
  return json(list);
}

export async function POST(request) {
  const body = await request.json();
  if (!body.staffId || !body.date || !body.status) {
    return json({ error: 'staffId, date, and status are required' }, 400);
  }
  let record = store.staffAttendance.find(
    (a) => a.staffId === body.staffId && a.date === body.date
  );
  if (record) {
    Object.assign(record, {
      status: body.status,
      checkIn: body.checkIn ?? record.checkIn,
      checkOut: body.checkOut ?? record.checkOut,
    });
  } else {
    const id = `SA${String(store.counters.staffAttendance).padStart(3, '0')}`;
    store.counters.staffAttendance += 1;
    record = {
      id,
      staffId: body.staffId,
      date: body.date,
      status: body.status,
      checkIn: body.checkIn || null,
      checkOut: body.checkOut || null,
    };
    store.staffAttendance.push(record);
  }
  return json(
    {
      ...record,
      staffName: store.teachers.find((t) => t.id === record.staffId)?.name || null,
    },
    201
  );
}
