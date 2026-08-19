import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET(request) {
  const { searchParams } = new URL(request.url);
  const classId = searchParams.get('classId');
  let list = store.assignments.map((a) => ({
    ...a,
    subjectName: store.subjects.find((s) => s.id === a.subjectId)?.name || null,
    className: store.classes.find((c) => c.id === a.classId)?.name || null,
    marksCount: store.assignmentMarks.filter((m) => m.assignmentId === a.id).length,
  }));
  if (classId) list = list.filter((a) => a.classId === classId);
  return json(list);
}

export async function POST(request) {
  const body = await request.json();
  if (!body.title || !body.subjectId || !body.classId) {
    return json({ error: 'title, subjectId, and classId are required' }, 400);
  }
  const id = `ASN${String(store.counters.assignment).padStart(3, '0')}`;
  store.counters.assignment += 1;

  const assignment = {
    id,
    title: body.title,
    subjectId: body.subjectId,
    classId: body.classId,
    maxMarks: Number(body.maxMarks) || 20,
    dueDate: body.dueDate || null,
    status: body.status || 'open',
  };
  store.assignments.push(assignment);
  return json(
    {
      ...assignment,
      subjectName: store.subjects.find((s) => s.id === assignment.subjectId)?.name || null,
      className: store.classes.find((c) => c.id === assignment.classId)?.name || null,
      marksCount: 0,
    },
    201
  );
}
