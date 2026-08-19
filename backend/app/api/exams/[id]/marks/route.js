import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET(_request, { params }) {
  const exam = store.exams.find((e) => e.id === params.id);
  if (!exam) return json({ error: 'Exam not found' }, 404);
  return json(
    store.marks.filter((m) => m.examId === params.id).map(store.enrichMark)
  );
}

export async function POST(request, { params }) {
  const exam = store.exams.find((e) => e.id === params.id);
  if (!exam) return json({ error: 'Exam not found' }, 404);
  const body = await request.json();

  const entries = Array.isArray(body.marks) ? body.marks : [body];
  const saved = [];

  for (const entry of entries) {
    if (!entry.studentId || !entry.subjectId) {
      return json({ error: 'studentId and subjectId are required' }, 400);
    }
    const obtained = Number(entry.obtainedMarks);
    const maxMarks = Number(entry.maxMarks) || 100;
    if (Number.isNaN(obtained) || obtained < 0 || obtained > maxMarks) {
      return json({ error: `Invalid marks for ${entry.studentId}` }, 400);
    }

    let mark = store.marks.find(
      (m) =>
        m.examId === params.id &&
        m.studentId === entry.studentId &&
        m.subjectId === entry.subjectId
    );

    if (mark) {
      mark.obtainedMarks = obtained;
      mark.maxMarks = maxMarks;
      mark.teacherRemarks = entry.teacherRemarks ?? mark.teacherRemarks;
    } else {
      const id = `MK${String(store.counters.mark).padStart(3, '0')}`;
      store.counters.mark += 1;
      mark = {
        id,
        examId: params.id,
        studentId: entry.studentId,
        subjectId: entry.subjectId,
        obtainedMarks: obtained,
        maxMarks,
        teacherRemarks: entry.teacherRemarks || '',
      };
      store.marks.push(mark);
    }
    saved.push(store.enrichMark(mark));
  }

  if (exam.status === 'scheduled') exam.status = 'completed';
  return json(saved, 201);
}
