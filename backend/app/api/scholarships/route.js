import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET() {
  return json(
    store.scholarships.map((s) => {
      const student = store.students.find((st) => st.id === s.studentId);
      return {
        ...s,
        studentName: student ? `${student.firstName} ${student.lastName}` : null,
        studentCode: student?.studentId || null,
      };
    })
  );
}

export async function POST(request) {
  const body = await request.json();
  if (!body.studentId || body.value === undefined) {
    return json({ error: 'studentId and value are required' }, 400);
  }
  const id = `SCH${String(store.counters.scholarship).padStart(3, '0')}`;
  store.counters.scholarship += 1;

  const scholarship = {
    id,
    studentId: body.studentId,
    type: body.type || 'merit',
    discountType: body.discountType || 'percent',
    value: Number(body.value),
    reason: body.reason || '',
    sessionId: body.sessionId || store.academicSessions.find((s) => s.isCurrent)?.id,
    status: body.status || 'active',
  };
  store.scholarships.push(scholarship);
  const student = store.students.find((st) => st.id === scholarship.studentId);
  return json(
    {
      ...scholarship,
      studentName: student ? `${student.firstName} ${student.lastName}` : null,
      studentCode: student?.studentId || null,
    },
    201
  );
}
