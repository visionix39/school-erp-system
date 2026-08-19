import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export async function POST(request, { params }) {
  const leave = store.leaveRequests.find((l) => l.id === params.id);
  if (!leave) return json({ error: 'Leave request not found' }, 404);
  if (leave.status !== 'pending') {
    return json({ error: 'Only pending leaves can be rejected' }, 400);
  }
  const body = await request.json().catch(() => ({}));
  leave.status = 'rejected';
  leave.approvedBy = body.approvedBy || 'T007';
  leave.reviewedAt = new Date().toISOString();
  leave.reason = body.reason ? `${leave.reason} | Rejected: ${body.reason}` : leave.reason;
  return json({
    ...leave,
    staffName: store.teachers.find((t) => t.id === leave.staffId)?.name || null,
  });
}
