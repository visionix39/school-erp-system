import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET(request) {
  const { searchParams } = new URL(request.url);
  const classId = searchParams.get('classId');
  let list = store.onlineQuizzes.map(store.enrichQuiz);
  if (classId) list = list.filter((q) => q.classId === classId);
  return json(list);
}

export async function POST(request) {
  const body = await request.json();
  if (!body.title || !body.subjectId || !body.classId) {
    return json({ error: 'title, subjectId, and classId are required' }, 400);
  }
  const id = `QZ${String(store.counters.quiz).padStart(3, '0')}`;
  store.counters.quiz += 1;

  const questionIds = body.questionIds || [];
  const qs = questionIds
    .map((qid) => store.questions.find((q) => q.id === qid))
    .filter(Boolean);
  const maxMarks = qs.reduce((s, q) => s + (q.marks || 1), 0);

  const quiz = {
    id,
    title: body.title,
    subjectId: body.subjectId,
    classId: body.classId,
    durationMinutes: Number(body.durationMinutes) || 20,
    questionIds,
    status: body.status || 'draft',
    startAt: body.startAt || null,
    endAt: body.endAt || null,
    maxMarks,
  };
  store.onlineQuizzes.push(quiz);
  return json(store.enrichQuiz(quiz), 201);
}
