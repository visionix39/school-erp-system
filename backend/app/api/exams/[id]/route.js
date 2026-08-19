import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET(_request, { params }) {
  const exam = store.exams.find((e) => e.id === params.id);
  if (!exam) return json({ error: 'Exam not found' }, 404);
  return json(store.enrichExam(exam));
}

export async function PUT(request, { params }) {
  const exam = store.exams.find((e) => e.id === params.id);
  if (!exam) return json({ error: 'Exam not found' }, 404);
  const body = await request.json();
  Object.assign(exam, {
    name: body.name ?? exam.name,
    type: body.type ?? exam.type,
    sessionId: body.sessionId ?? exam.sessionId,
    classId: body.classId ?? exam.classId,
    status: body.status ?? exam.status,
    startDate: body.startDate ?? exam.startDate,
    endDate: body.endDate ?? exam.endDate,
  });
  return json(store.enrichExam(exam));
}
