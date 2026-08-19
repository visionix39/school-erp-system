import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET(_request, { params }) {
  const assignment = store.assignments.find((a) => a.id === params.id);
  if (!assignment) return json({ error: 'Assignment not found' }, 404);
  const marksList = store.assignmentMarks
    .filter((m) => m.assignmentId === params.id)
    .map((m) => {
      const student = store.students.find((s) => s.id === m.studentId);
      return {
        ...m,
        studentName: student ? `${student.firstName} ${student.lastName}` : null,
        studentCode: student?.studentId || null,
        maxMarks: assignment.maxMarks,
        percentage: assignment.maxMarks
          ? Math.round((m.obtainedMarks / assignment.maxMarks) * 10000) / 100
          : 0,
      };
    });
  return json(marksList);
}

export async function POST(request, { params }) {
  const assignment = store.assignments.find((a) => a.id === params.id);
  if (!assignment) return json({ error: 'Assignment not found' }, 404);
  const body = await request.json();
  if (!body.studentId || body.obtainedMarks === undefined) {
    return json({ error: 'studentId and obtainedMarks are required' }, 400);
  }

  const obtained = Number(body.obtainedMarks);
  if (obtained < 0 || obtained > assignment.maxMarks) {
    return json({ error: 'Invalid marks' }, 400);
  }

  let mark = store.assignmentMarks.find(
    (m) => m.assignmentId === params.id && m.studentId === body.studentId
  );
  if (mark) {
    mark.obtainedMarks = obtained;
    mark.remarks = body.remarks ?? mark.remarks;
  } else {
    const id = `AM${String(store.counters.assignmentMark).padStart(3, '0')}`;
    store.counters.assignmentMark += 1;
    mark = {
      id,
      assignmentId: params.id,
      studentId: body.studentId,
      obtainedMarks: obtained,
      remarks: body.remarks || '',
    };
    store.assignmentMarks.push(mark);
  }

  const student = store.students.find((s) => s.id === mark.studentId);
  return json(
    {
      ...mark,
      studentName: student ? `${student.firstName} ${student.lastName}` : null,
      maxMarks: assignment.maxMarks,
    },
    201
  );
}
