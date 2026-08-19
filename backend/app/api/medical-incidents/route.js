import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET() {
  return json(
    store.medicalIncidents.map((i) => {
      const student = store.students.find((s) => s.id === i.studentId);
      return {
        ...i,
        studentName: student ? `${student.firstName} ${student.lastName}` : null,
        treatedByName: store.teachers.find((t) => t.id === i.treatedBy)?.name || null,
      };
    })
  );
}

export async function POST(request) {
  const body = await request.json();
  if (!body.studentId || !body.description) {
    return json({ error: 'studentId and description are required' }, 400);
  }
  const id = `MI${String(store.counters.medicalIncident).padStart(3, '0')}`;
  store.counters.medicalIncident += 1;
  const incident = {
    id,
    studentId: body.studentId,
    type: body.type || 'injury',
    date: body.date || new Date().toISOString().slice(0, 10),
    time: body.time || new Date().toISOString().slice(11, 16),
    description: body.description,
    actionTaken: body.actionTaken || '',
    severity: body.severity || 'minor',
    treatedBy: body.treatedBy || 'T009',
    followUp: body.followUp || '',
  };
  store.medicalIncidents.push(incident);
  const student = store.students.find((s) => s.id === incident.studentId);
  return json(
    {
      ...incident,
      studentName: student ? `${student.firstName} ${student.lastName}` : null,
    },
    201
  );
}
