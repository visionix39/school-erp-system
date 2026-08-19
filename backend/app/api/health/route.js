import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET(request) {
  const { searchParams } = new URL(request.url);
  const studentId = searchParams.get('studentId');
  const active = store.students.filter((s) => s.status === 'active');
  if (studentId) {
    const student = store.students.find((s) => s.id === studentId);
    if (!student) return json({ error: 'Student not found' }, 404);
    return json(store.enrichHealthProfile(student));
  }
  return json(active.map(store.enrichHealthProfile));
}
