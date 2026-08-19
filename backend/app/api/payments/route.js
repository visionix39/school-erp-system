import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function GET(request) {
  const { searchParams } = new URL(request.url);
  const studentId = searchParams.get('studentId');
  let list = store.payments.map(store.enrichPayment);
  if (studentId) list = list.filter((p) => p.studentId === studentId);
  return json(list.sort((a, b) => new Date(b.paidAt) - new Date(a.paidAt)));
}
