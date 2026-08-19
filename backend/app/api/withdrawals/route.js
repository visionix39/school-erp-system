import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export async function POST(request) {
  const body = await request.json();
  const { studentId, reason } = body;

  const student = store.students.find((s) => s.id === studentId);
  if (!student) return json({ error: 'Student not found' }, 404);
  if (student.status !== 'active') {
    return json({ error: 'Only active students can be withdrawn' }, 400);
  }

  student.status = 'withdrawn';
  student.withdrawalDate = new Date().toISOString().slice(0, 10);
  student.withdrawalReason = reason || 'Withdrawn by parent/guardian';

  return json(store.enrichStudent(student));
}
