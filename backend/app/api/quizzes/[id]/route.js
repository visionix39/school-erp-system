import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET(_request, { params }) {
  const quiz = store.onlineQuizzes.find((q) => q.id === params.id);
  if (!quiz) return json({ error: 'Quiz not found' }, 404);
  return json({
    ...store.enrichQuiz(quiz),
    attempts: store.quizAttempts.filter((a) => a.quizId === params.id),
  });
}

export async function PUT(request, { params }) {
  const quiz = store.onlineQuizzes.find((q) => q.id === params.id);
  if (!quiz) return json({ error: 'Quiz not found' }, 404);
  const body = await request.json();
  Object.assign(quiz, {
    title: body.title ?? quiz.title,
    status: body.status ?? quiz.status,
    durationMinutes: body.durationMinutes ?? quiz.durationMinutes,
    questionIds: body.questionIds ?? quiz.questionIds,
    startAt: body.startAt ?? quiz.startAt,
    endAt: body.endAt ?? quiz.endAt,
  });
  if (body.questionIds) {
    const qs = quiz.questionIds
      .map((qid) => store.questions.find((q) => q.id === qid))
      .filter(Boolean);
    quiz.maxMarks = qs.reduce((s, q) => s + (q.marks || 1), 0);
  }
  return json(store.enrichQuiz(quiz));
}
