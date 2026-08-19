import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET(_request, { params }) {
  const exam = store.exams.find((e) => e.id === params.id);
  if (!exam) return json({ error: 'Exam not found' }, 404);
  const schedules = store.examSchedules
    .filter((s) => s.examId === params.id)
    .map((s) => ({
      ...s,
      subjectName: store.subjects.find((sub) => sub.id === s.subjectId)?.name || null,
    }));
  return json(schedules);
}

export async function POST(request, { params }) {
  const exam = store.exams.find((e) => e.id === params.id);
  if (!exam) return json({ error: 'Exam not found' }, 404);
  const body = await request.json();
  if (!body.subjectId || !body.date) {
    return json({ error: 'subjectId and date are required' }, 400);
  }

  const id = `ES${String(store.counters.examSchedule).padStart(3, '0')}`;
  store.counters.examSchedule += 1;

  const schedule = {
    id,
    examId: params.id,
    subjectId: body.subjectId,
    date: body.date,
    startTime: body.startTime || '09:00',
    endTime: body.endTime || '11:00',
    maxMarks: Number(body.maxMarks) || 100,
    venue: body.venue || '',
  };
  store.examSchedules.push(schedule);

  if (exam.status === 'draft') exam.status = 'scheduled';

  return json(
    {
      ...schedule,
      subjectName: store.subjects.find((s) => s.id === schedule.subjectId)?.name || null,
    },
    201
  );
}
