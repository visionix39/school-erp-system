import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET() {
  return json(
    store.staffPerformance.map((p) => ({
      ...p,
      staffName: store.teachers.find((t) => t.id === p.staffId)?.name || null,
      sessionName: store.academicSessions.find((s) => s.id === p.sessionId)?.name || null,
      reviewedByName: store.teachers.find((t) => t.id === p.reviewedBy)?.name || null,
    }))
  );
}

export async function POST(request) {
  const body = await request.json();
  if (!body.staffId || body.rating === undefined) {
    return json({ error: 'staffId and rating are required' }, 400);
  }
  const id = `PERF${String(store.counters.performance).padStart(3, '0')}`;
  store.counters.performance += 1;
  const record = {
    id,
    staffId: body.staffId,
    sessionId: body.sessionId || store.academicSessions.find((s) => s.isCurrent)?.id,
    rating: Number(body.rating),
    punctuality: Number(body.punctuality) || Number(body.rating),
    teachingQuality: Number(body.teachingQuality) || Number(body.rating),
    studentFeedback: Number(body.studentFeedback) || Number(body.rating),
    remarks: body.remarks || '',
    reviewedBy: body.reviewedBy || 'T007',
    reviewedAt: new Date().toISOString().slice(0, 10),
  };
  store.staffPerformance.push(record);
  return json(
    {
      ...record,
      staffName: store.teachers.find((t) => t.id === record.staffId)?.name || null,
    },
    201
  );
}
