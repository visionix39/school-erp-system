import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET(request, { params }) {
  const exam = store.exams.find((e) => e.id === params.id);
  if (!exam) return json({ error: 'Exam not found' }, 404);

  const { searchParams } = new URL(request.url);
  const studentId = searchParams.get('studentId');

  if (studentId) {
    const card = store.buildReportCard(params.id, studentId);
    if (!card) return json({ error: 'Report card not found' }, 404);
    return json(card);
  }

  const students = store.students.filter(
    (s) => s.classId === exam.classId && s.status === 'active'
  );
  const cards = students
    .map((s) => store.buildReportCard(params.id, s.id))
    .filter((c) => c && c.subjects.length > 0);
  return json(cards);
}
