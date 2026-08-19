import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET(_request, { params }) {
  const workload = store.getTeacherWorkload(params.id);
  if (!workload) return json({ error: 'Staff not found' }, 404);
  return json(workload);
}
