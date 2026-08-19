import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET(request) {
  const { searchParams } = new URL(request.url);
  const subjectId = searchParams.get('subjectId');
  let list = store.questions.map((q) => ({
    ...q,
    subjectName: store.subjects.find((s) => s.id === q.subjectId)?.name || null,
  }));
  if (subjectId) list = list.filter((q) => q.subjectId === subjectId);
  return json(list);
}

export async function POST(request) {
  const body = await request.json();
  if (!body.question || !body.subjectId || !Array.isArray(body.options)) {
    return json({ error: 'question, subjectId, and options are required' }, 400);
  }
  const id = `Q${String(store.counters.question).padStart(3, '0')}`;
  store.counters.question += 1;

  const question = {
    id,
    subjectId: body.subjectId,
    type: body.type || 'mcq',
    question: body.question,
    options: body.options,
    correctAnswer: Number(body.correctAnswer) || 0,
    difficulty: body.difficulty || 'medium',
    marks: Number(body.marks) || 1,
  };
  store.questions.push(question);
  return json(
    {
      ...question,
      subjectName: store.subjects.find((s) => s.id === question.subjectId)?.name || null,
    },
    201
  );
}
