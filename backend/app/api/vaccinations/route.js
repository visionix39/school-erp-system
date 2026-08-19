import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET(request) {
  const { searchParams } = new URL(request.url);
  const studentId = searchParams.get('studentId');
  let list = store.vaccinations.map((v) => {
    const student = store.students.find((s) => s.id === v.studentId);
    return {
      ...v,
      studentName: student ? `${student.firstName} ${student.lastName}` : null,
    };
  });
  if (studentId) list = list.filter((v) => v.studentId === studentId);
  return json(list);
}

export async function POST(request) {
  const body = await request.json();
  if (!body.studentId || !body.vaccine) {
    return json({ error: 'studentId and vaccine are required' }, 400);
  }
  const id = `VAC${String(store.counters.vaccination).padStart(3, '0')}`;
  store.counters.vaccination += 1;
  const record = {
    id,
    studentId: body.studentId,
    vaccine: body.vaccine,
    dose: body.dose || '1st',
    date: body.date || new Date().toISOString().slice(0, 10),
    administeredBy: body.administeredBy || 'School Nurse',
    notes: body.notes || '',
  };
  store.vaccinations.push(record);
  const student = store.students.find((s) => s.id === record.studentId);
  return json(
    {
      ...record,
      studentName: student ? `${student.firstName} ${student.lastName}` : null,
    },
    201
  );
}
