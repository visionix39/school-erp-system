import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET(request) {
  const { searchParams } = new URL(request.url);
  const classId = searchParams.get('classId');
  const status = searchParams.get('status');
  let list = store.exams.map(store.enrichExam);
  if (classId) list = list.filter((e) => e.classId === classId);
  if (status) list = list.filter((e) => e.status === status);
  return json(list);
}

export async function POST(request) {
  const body = await request.json();
  if (!body.name || !body.classId) {
    return json({ error: 'name and classId are required' }, 400);
  }
  const id = `EX${String(store.counters.exam).padStart(3, '0')}`;
  store.counters.exam += 1;

  const exam = {
    id,
    name: body.name,
    type: body.type || 'midterm',
    sessionId: body.sessionId || store.academicSessions.find((s) => s.isCurrent)?.id,
    classId: body.classId,
    status: body.status || 'draft',
    startDate: body.startDate || null,
    endDate: body.endDate || null,
    publishedAt: null,
  };
  store.exams.push(exam);
  return json(store.enrichExam(exam), 201);
}
