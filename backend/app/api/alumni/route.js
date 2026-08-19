import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET() {
  const alumni = store.students
    .filter((s) => s.status === 'alumni')
    .map(store.enrichStudent);
  return json(alumni);
}

export async function POST(request) {
  const body = await request.json();
  const { studentIds, graduationYear } = body;

  if (!studentIds?.length) return json({ error: 'studentIds required' }, 400);

  const updated = [];
  for (const id of studentIds) {
    const student = store.students.find((s) => s.id === id);
    if (!student || student.status !== 'active') continue;
    student.status = 'alumni';
    student.graduationYear = graduationYear || String(new Date().getFullYear());
    updated.push(store.enrichStudent(student));
  }

  return json({ count: updated.length, alumni: updated }, 201);
}
