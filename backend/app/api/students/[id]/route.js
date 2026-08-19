import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET(_request, { params }) {
  const student = store.students.find((s) => s.id === params.id);
  if (!student) return json({ error: 'Student not found' }, 404);
  return json(store.enrichStudent(student));
}

export async function PUT(request, { params }) {
  const student = store.students.find((s) => s.id === params.id);
  if (!student) return json({ error: 'Student not found' }, 404);

  const body = await request.json();
  const fields = [
    'firstName',
    'lastName',
    'dateOfBirth',
    'gender',
    'bloodGroup',
    'email',
    'phone',
    'address',
    'parentGuardian',
    'emergencyContacts',
    'medical',
    'documents',
    'previousSchoolRecords',
  ];

  fields.forEach((key) => {
    if (body[key] !== undefined) student[key] = body[key];
  });

  return json(store.enrichStudent(student));
}
