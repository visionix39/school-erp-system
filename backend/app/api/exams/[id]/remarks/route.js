import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET(_request, { params }) {
  return json(store.teacherRemarks.filter((r) => r.examId === params.id));
}

export async function POST(request, { params }) {
  const exam = store.exams.find((e) => e.id === params.id);
  if (!exam) return json({ error: 'Exam not found' }, 404);
  const body = await request.json();
  if (!body.studentId || !body.remarks) {
    return json({ error: 'studentId and remarks are required' }, 400);
  }

  let remark = store.teacherRemarks.find(
    (r) => r.examId === params.id && r.studentId === body.studentId
  );
  if (remark) {
    remark.remarks = body.remarks;
    remark.teacherId = body.teacherId || remark.teacherId;
  } else {
    const id = `RM${String(store.counters.remark).padStart(3, '0')}`;
    store.counters.remark += 1;
    remark = {
      id,
      examId: params.id,
      studentId: body.studentId,
      remarks: body.remarks,
      teacherId: body.teacherId || store.teachers[0]?.id,
    };
    store.teacherRemarks.push(remark);
  }
  return json(remark, 201);
}
