import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET(_request, { params }) {
  const student = store.students.find((s) => s.id === params.id);
  if (!student) return json({ error: 'Student not found' }, 404);
  return json(store.enrichHealthProfile(student));
}

export async function PUT(request, { params }) {
  const student = store.students.find((s) => s.id === params.id);
  if (!student) return json({ error: 'Student not found' }, 404);
  const body = await request.json();
  if (body.bloodGroup !== undefined) student.bloodGroup = body.bloodGroup;
  if (!student.medical) student.medical = {};
  if (body.allergies !== undefined) student.medical.allergies = body.allergies;
  if (body.conditions !== undefined) student.medical.conditions = body.conditions;
  if (body.medications !== undefined) student.medical.medications = body.medications;
  if (body.doctorName !== undefined) student.medical.doctorName = body.doctorName;
  if (body.doctorPhone !== undefined) student.medical.doctorPhone = body.doctorPhone;
  if (body.emergencyContacts) student.emergencyContacts = body.emergencyContacts;
  return json(store.enrichHealthProfile(student));
}
