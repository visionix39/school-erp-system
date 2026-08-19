import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET() {
  return json(
    store.clinicVisits.map((v) => {
      const student = store.students.find((s) => s.id === v.studentId);
      return {
        ...v,
        studentName: student ? `${student.firstName} ${student.lastName}` : null,
        nurseName: store.teachers.find((t) => t.id === v.nurseId)?.name || null,
      };
    })
  );
}

export async function POST(request) {
  const body = await request.json();
  if (!body.studentId || !body.chiefComplaint) {
    return json({ error: 'studentId and chiefComplaint are required' }, 400);
  }
  const id = `CV${String(store.counters.clinicVisit).padStart(3, '0')}`;
  store.counters.clinicVisit += 1;
  const visit = {
    id,
    studentId: body.studentId,
    date: body.date || new Date().toISOString().slice(0, 10),
    time: body.time || new Date().toISOString().slice(11, 16),
    chiefComplaint: body.chiefComplaint,
    diagnosis: body.diagnosis || '',
    treatment: body.treatment || '',
    nurseId: body.nurseId || 'T009',
    disposition: body.disposition || 'Returned to class',
  };
  store.clinicVisits.push(visit);
  const student = store.students.find((s) => s.id === visit.studentId);
  return json(
    {
      ...visit,
      studentName: student ? `${student.firstName} ${student.lastName}` : null,
      nurseName: store.teachers.find((t) => t.id === visit.nurseId)?.name || null,
    },
    201
  );
}
