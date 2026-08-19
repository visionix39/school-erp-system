import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET(request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');
  const classId = searchParams.get('classId');
  const sectionId = searchParams.get('sectionId');

  let list = store.students.map(store.enrichStudent);
  if (status) list = list.filter((s) => s.status === status);
  if (classId) list = list.filter((s) => s.classId === classId);
  if (sectionId) list = list.filter((s) => s.sectionId === sectionId);

  return json(list);
}
