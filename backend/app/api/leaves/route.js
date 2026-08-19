import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET(request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');
  let list = store.leaveRequests.map((l) => ({
    ...l,
    staffName: store.teachers.find((t) => t.id === l.staffId)?.name || null,
    approvedByName: store.teachers.find((t) => t.id === l.approvedBy)?.name || null,
  }));
  if (status) list = list.filter((l) => l.status === status);
  return json(list);
}

export async function POST(request) {
  const body = await request.json();
  if (!body.staffId || !body.startDate || !body.endDate) {
    return json({ error: 'staffId, startDate, and endDate are required' }, 400);
  }
  const start = new Date(body.startDate);
  const end = new Date(body.endDate);
  const days =
    body.days ||
    Math.max(1, Math.round((end - start) / (1000 * 60 * 60 * 24)) + 1);

  const id = `LV${String(store.counters.leave).padStart(3, '0')}`;
  store.counters.leave += 1;
  const leave = {
    id,
    staffId: body.staffId,
    type: body.type || 'casual',
    startDate: body.startDate,
    endDate: body.endDate,
    days,
    reason: body.reason || '',
    status: 'pending',
    approvedBy: null,
    reviewedAt: null,
  };
  store.leaveRequests.push(leave);
  return json(
    {
      ...leave,
      staffName: store.teachers.find((t) => t.id === leave.staffId)?.name || null,
    },
    201
  );
}
