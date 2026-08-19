import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export async function POST(request, { params }) {
  const leave = store.leaveRequests.find((l) => l.id === params.id);
  if (!leave) return json({ error: 'Leave request not found' }, 404);
  if (leave.status !== 'pending') {
    return json({ error: 'Only pending leaves can be approved' }, 400);
  }
  const body = await request.json().catch(() => ({}));
  leave.status = 'approved';
  leave.approvedBy = body.approvedBy || 'T007';
  leave.reviewedAt = new Date().toISOString();
  return json({
    ...leave,
    staffName: store.teachers.find((t) => t.id === leave.staffId)?.name || null,
    approvedByName: store.teachers.find((t) => t.id === leave.approvedBy)?.name || null,
  });
}
