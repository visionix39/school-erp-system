import store from '@/lib/store';
import { json, corsOptions } from '@/lib/api';

export function OPTIONS() {
  return corsOptions();
}

export function POST(_request, { params }) {
  const record = store.payrollRecords.find((p) => p.id === params.id);
  if (!record) return json({ error: 'Payroll record not found' }, 404);
  record.status = 'paid';
  record.paidAt = new Date().toISOString();
  const staff = store.teachers.find((t) => t.id === record.staffId);
  return json({
    ...record,
    staffName: staff?.name || null,
    employeeId: staff?.employeeId || null,
  });
}
