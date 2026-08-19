import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export async function POST(request, { params }) {
  const quiz = store.onlineQuizzes.find((q) => q.id === params.id);
  if (!quiz) return json({ error: 'Quiz not found' }, 404);
  if (quiz.status !== 'published') {
    return json({ error: 'Quiz is not open for attempts' }, 400);
  }

  const body = await request.json();
  if (!body.studentId || !body.answers) {
    return json({ error: 'studentId and answers are required' }, 400);
  }

  let score = 0;
  let maxMarks = 0;
  for (const qid of quiz.questionIds) {
    const q = store.questions.find((x) => x.id === qid);
    if (!q) continue;
    maxMarks += q.marks || 1;
    if (Number(body.answers[qid]) === q.correctAnswer) {
      score += q.marks || 1;
    }
  }

  const id = `QA${String(store.counters.quizAttempt).padStart(3, '0')}`;
  store.counters.quizAttempt += 1;

  const attempt = {
    id,
    quizId: params.id,
    studentId: body.studentId,
    answers: body.answers,
    score,
    maxMarks,
    submittedAt: new Date().toISOString(),
  };
  store.quizAttempts.push(attempt);

  const student = store.students.find((s) => s.id === body.studentId);
  return json(
    {
      ...attempt,
      studentName: student ? `${student.firstName} ${student.lastName}` : null,
      percentage: maxMarks ? Math.round((score / maxMarks) * 10000) / 100 : 0,
    },
    201
  );
}
