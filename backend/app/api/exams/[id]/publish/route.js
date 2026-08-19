import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function POST(_request, { params }) {
  const exam = store.exams.find((e) => e.id === params.id);
  if (!exam) return json({ error: 'Exam not found' }, 404);

  const hasMarks = store.marks.some((m) => m.examId === exam.id);
  if (!hasMarks) {
    return json({ error: 'Cannot publish: no marks entered yet' }, 400);
  }

  exam.status = 'published';
  exam.publishedAt = new Date().toISOString();
  return json(store.enrichExam(exam));
}
